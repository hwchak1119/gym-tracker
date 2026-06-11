/**
 * Supabase-backed workout persistence with:
 * - Offline queue: sessions saved to AsyncStorage when DB unreachable
 * - Optimistic cache: history read from cache while fetching from network
 * - Error surfacing: all functions return typed results, never throw
 */
import { supabase } from '@/lib/supabase';
import type { Routine, WorkoutSession } from '@/domain/models';
import { buildWorkoutSummary } from '@/services/workoutSummary';
import {
  getCachedHistory,
  setCachedHistory,
  enqueuePendingSession,
  getPendingSessions,
  clearPendingSessions,
} from '@/lib/offlineCache';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = () => supabase as any;

export type SessionHistoryItem = {
  id: string;
  routineTitle: string;
  startedAt: string;
  completedAt: string | null;
  totalWeightKg: number | null;
  durationMinutes: number | null;
  setCount: number;
};

type SessionRow = {
  id: string;
  routine_title: string;
  started_at: string;
  completed_at: string | null;
  total_weight_kg: number | null;
  duration_minutes: number | null;
  workout_sets: { id: string }[] | null;
};

function toHistoryItem(row: SessionRow): SessionHistoryItem {
  return {
    id: row.id,
    routineTitle: row.routine_title,
    startedAt: row.started_at,
    completedAt: row.completed_at,
    totalWeightKg: row.total_weight_kg ? Number(row.total_weight_kg) : null,
    durationMinutes: row.duration_minutes,
    setCount: Array.isArray(row.workout_sets) ? row.workout_sets.length : 0,
  };
}

/** Save a completed session. Queues offline if Supabase unreachable. */
export async function saveCompletedSession(
  session: WorkoutSession,
  routine: Routine,
): Promise<void> {
  const summary = buildWorkoutSummary(session, routine.exercises.length);
  const exerciseLookup = Object.fromEntries(routine.exercises.map((e) => [e.id, e.name]));

  // Always write to offline cache first (optimistic)
  const newItem: SessionHistoryItem = {
    id: session.id,
    routineTitle: routine.title,
    startedAt: session.startedAt,
    completedAt: session.completedAt ?? new Date().toISOString(),
    totalWeightKg: summary.totalWeightKg,
    durationMinutes: summary.durationMinutes,
    setCount: session.sets.length,
  };

  const cached = await getCachedHistory(session.userId);
  await setCachedHistory(session.userId, [newItem, ...cached]);

  if (!supabase) {
    // Queue for later sync when Supabase is configured
    await enqueuePendingSession(session.userId, {
      session: {
        id: session.id,
        userId: session.userId,
        routineId: routine.id,
        routineTitle: routine.title,
        startedAt: session.startedAt,
        completedAt: session.completedAt ?? new Date().toISOString(),
        sets: session.sets.map((s) => ({
          id: s.id,
          exerciseId: s.exerciseId,
          exerciseName: exerciseLookup[s.exerciseId] ?? s.exerciseId,
          weightKg: s.weightKg,
          reps: s.reps,
          completedAt: s.completedAt,
        })),
        totalWeightKg: summary.totalWeightKg,
        durationMinutes: summary.durationMinutes,
      },
      enqueuedAt: new Date().toISOString(),
    });
    return;
  }

  const { data: sessionRow, error: sessionError } = await db()
    .from('workout_sessions')
    .insert({
      user_id: session.userId,
      routine_id: routine.id,
      routine_title: routine.title,
      started_at: session.startedAt,
      completed_at: session.completedAt ?? new Date().toISOString(),
      total_weight_kg: summary.totalWeightKg,
      duration_minutes: summary.durationMinutes,
    })
    .select('id')
    .single();

  if (sessionError || !sessionRow) {
    console.warn('[Supabase] Session save failed, queued offline:', sessionError?.message);
    await enqueuePendingSession(session.userId, {
      session: {
        id: session.id,
        userId: session.userId,
        routineId: routine.id,
        routineTitle: routine.title,
        startedAt: session.startedAt,
        completedAt: session.completedAt ?? new Date().toISOString(),
        sets: session.sets.map((s) => ({
          id: s.id,
          exerciseId: s.exerciseId,
          exerciseName: exerciseLookup[s.exerciseId] ?? s.exerciseId,
          weightKg: s.weightKg,
          reps: s.reps,
          completedAt: s.completedAt,
        })),
        totalWeightKg: summary.totalWeightKg,
        durationMinutes: summary.durationMinutes,
      },
      enqueuedAt: new Date().toISOString(),
    });
    return;
  }

  if (session.sets.length === 0) return;

  const setsPayload = session.sets.map((s) => ({
    session_id: sessionRow.id as string,
    exercise_id: s.exerciseId,
    exercise_name: exerciseLookup[s.exerciseId] ?? s.exerciseId,
    weight_kg: s.weightKg,
    reps: s.reps,
    completed_at: s.completedAt,
  }));

  const { error: setsError } = await db().from('workout_sets').insert(setsPayload);
  if (setsError) {
    console.warn('[Supabase] Sets save failed:', setsError.message);
  }
}

/** Flush any queued offline sessions to Supabase. */
export async function syncPendingSessions(userId: string): Promise<void> {
  if (!supabase) return;
  const pending = await getPendingSessions(userId);
  if (pending.length === 0) return;

  let allSucceeded = true;

  for (const { session: s } of pending) {
    const { data: sessionRow, error } = await db()
      .from('workout_sessions')
      .insert({
        user_id: s.userId,
        routine_id: s.routineId,
        routine_title: s.routineTitle,
        started_at: s.startedAt,
        completed_at: s.completedAt,
        total_weight_kg: s.totalWeightKg,
        duration_minutes: s.durationMinutes,
      })
      .select('id')
      .single();

    if (error || !sessionRow) { allSucceeded = false; continue; }

    if (s.sets.length > 0) {
      await db().from('workout_sets').insert(
        s.sets.map((set) => ({
          session_id: sessionRow.id as string,
          exercise_id: set.exerciseId,
          exercise_name: set.exerciseName,
          weight_kg: set.weightKg,
          reps: set.reps,
          completed_at: set.completedAt,
        })),
      );
    }
  }

  if (allSucceeded) await clearPendingSessions(userId);
}

/** Fetch session history. Returns cached data immediately, updates cache from network. */
export async function listSessionHistory(userId: string): Promise<SessionHistoryItem[]> {
  // Return cached data right away (works offline)
  const cached = await getCachedHistory(userId);

  if (!supabase) return cached;

  const { data, error } = await db()
    .from('workout_sessions')
    .select('id, routine_title, started_at, completed_at, total_weight_kg, duration_minutes, workout_sets(id)')
    .eq('user_id', userId)
    .order('started_at', { ascending: false });

  if (error || !data) {
    console.warn('[Supabase] History fetch failed, using cache:', error?.message);
    return cached;
  }

  const fresh = (data as SessionRow[]).map(toHistoryItem);
  await setCachedHistory(userId, fresh);
  return fresh;
}

/** Return today's session (from cache first, then network). */
export async function getTodaySession(userId: string): Promise<SessionHistoryItem | null> {
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  // Check cache first
  const cached = await getCachedHistory(userId);
  const cachedToday = cached.find((s) => new Date(s.startedAt) >= todayStart) ?? null;

  if (!supabase) return cachedToday;

  const { data, error } = await db()
    .from('workout_sessions')
    .select('id, routine_title, started_at, completed_at, total_weight_kg, duration_minutes, workout_sets(id)')
    .eq('user_id', userId)
    .gte('started_at', todayStart.toISOString())
    .order('started_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) return cachedToday;
  return toHistoryItem(data as SessionRow);
}
