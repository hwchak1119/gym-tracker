import { describe, expect, it } from 'vitest';

import type { WorkoutSession } from '@/domain/models';
import {
  buildWorkoutSummary,
  calculateDurationMinutes,
  calculateLiftedWeightKg,
  isRoutineComplete,
} from './workoutSummary';

const session: WorkoutSession = {
  id: 'session-1',
  userId: 'user-1',
  routineId: 'routine-chest',
  startedAt: '2026-06-09T08:00:00.000Z',
  completedAt: '2026-06-09T08:45:00.000Z',
  sets: [
    { id: 'set-1', exerciseId: 'bench', weightKg: 80, reps: 8, completedAt: '2026-06-09T08:05:00.000Z' },
    { id: 'set-2', exerciseId: 'bench', weightKg: 80, reps: 6, completedAt: '2026-06-09T08:09:00.000Z' },
    { id: 'set-3', exerciseId: 'fly', weightKg: 18, reps: 12, completedAt: '2026-06-09T08:22:00.000Z' },
  ],
};

describe('workout summary calculations', () => {
  it('sums lifted weight from weight multiplied by reps', () => {
    expect(calculateLiftedWeightKg(session)).toBe(1336);
  });

  it('formats duration as whole minutes', () => {
    expect(calculateDurationMinutes(session)).toBe(45);
  });

  it('detects whether all expected exercises are represented by sets', () => {
    expect(isRoutineComplete(session, 2)).toBe(true);
    expect(isRoutineComplete(session, 3)).toBe(false);
  });

  it('builds a complete routine summary object', () => {
    expect(buildWorkoutSummary(session, 2)).toMatchObject({
      totalWeightKg: 1336,
      durationMinutes: 45,
      completedExerciseCount: 2,
    });
  });
});
