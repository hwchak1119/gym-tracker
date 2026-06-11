import type { WorkoutSession, WorkoutSummary } from '@/domain/models';

export function calculateLiftedWeightKg(session: WorkoutSession): number {
  return session.sets.reduce((total, set) => total + set.weightKg * set.reps, 0);
}

export function calculateDurationMinutes(session: WorkoutSession): number {
  const end = session.completedAt ? new Date(session.completedAt) : new Date();
  const start = new Date(session.startedAt);
  return Math.max(1, Math.round((end.getTime() - start.getTime()) / 60000));
}

export function isRoutineComplete(session: WorkoutSession, expectedExerciseCount: number): boolean {
  const completedExerciseIds = new Set(session.sets.map((set) => set.exerciseId));
  return completedExerciseIds.size >= expectedExerciseCount;
}

export function buildWorkoutSummary(
  session: WorkoutSession,
  expectedExerciseCount: number,
): WorkoutSummary {
  const totalWeightKg = calculateLiftedWeightKg(session);

  return {
    totalWeightKg,
    durationMinutes: calculateDurationMinutes(session),
    completedExerciseCount: new Set(session.sets.map((set) => set.exerciseId)).size,
    comparisonTitle: totalWeightKg >= 9000 ? 'You lifted a helicopter today' : 'You lifted serious steel today',
  };
}
