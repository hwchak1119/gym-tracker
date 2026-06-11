/**
 * Simple AsyncStorage-based offline cache.
 * Stores session history locally so history screen works without network.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { SessionHistoryItem } from '@/repositories/supabaseWorkoutRepository';

const HISTORY_KEY = (userId: string) => `@gym_tracker/history/${userId}`;
const PENDING_KEY = (userId: string) => `@gym_tracker/pending/${userId}`;

/** Read cached history for a user. Returns [] on miss/error. */
export async function getCachedHistory(userId: string): Promise<SessionHistoryItem[]> {
  try {
    const raw = await AsyncStorage.getItem(HISTORY_KEY(userId));
    if (!raw) return [];
    return JSON.parse(raw) as SessionHistoryItem[];
  } catch {
    return [];
  }
}

/** Write history to cache, replacing any previous value. */
export async function setCachedHistory(
  userId: string,
  items: SessionHistoryItem[],
): Promise<void> {
  try {
    await AsyncStorage.setItem(HISTORY_KEY(userId), JSON.stringify(items));
  } catch {
    // Ignore write errors — cache is best-effort
  }
}

/** Pending session shape (what we need to retry uploading). */
export type PendingSession = {
  session: {
    id: string;
    userId: string;
    routineId: string;
    routineTitle: string;
    startedAt: string;
    completedAt: string;
    sets: Array<{
      id: string;
      exerciseId: string;
      exerciseName: string;
      weightKg: number;
      reps: number;
      completedAt: string;
    }>;
    totalWeightKg: number;
    durationMinutes: number;
  };
  enqueuedAt: string;
};

/** Queue a session for upload when back online. */
export async function enqueuePendingSession(
  userId: string,
  pending: PendingSession,
): Promise<void> {
  try {
    const existing = await getPendingSessions(userId);
    existing.push(pending);
    await AsyncStorage.setItem(PENDING_KEY(userId), JSON.stringify(existing));
  } catch {
    // Ignore
  }
}

/** Get all queued sessions. */
export async function getPendingSessions(userId: string): Promise<PendingSession[]> {
  try {
    const raw = await AsyncStorage.getItem(PENDING_KEY(userId));
    if (!raw) return [];
    return JSON.parse(raw) as PendingSession[];
  } catch {
    return [];
  }
}

/** Clear the pending queue after a successful sync. */
export async function clearPendingSessions(userId: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(PENDING_KEY(userId));
  } catch {
    // Ignore
  }
}
