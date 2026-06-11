import type {
  BodyRepository,
  GroupRepository,
  NutritionRepository,
  WorkoutRepository,
} from '@/domain/repositories';
import { buildWorkoutSummary } from '@/services/workoutSummary';
import {
  calorieGoals,
  exerciseDates,
  friendGroups,
  friends,
  mealsToday,
  routines,
  sampleSession,
  viewer,
  weightEntries,
} from '@/data/mockData';

export const workoutRepository: WorkoutRepository = {
  async listRoutines() {
    return routines;
  },
  async getRoutine(type) {
    const routine = routines.find((item) => item.type === type);
    if (!routine) {
      throw new Error(`Routine not found: ${type}`);
    }
    return routine;
  },
  async createSession(userId, routineId) {
    return { id: `session-${Date.now()}`, userId, routineId, startedAt: new Date().toISOString(), sets: [] };
  },
  async addSet(_sessionId, set) {
    return { ...set, id: `set-${Date.now()}`, completedAt: new Date().toISOString() };
  },
  async completeSession(_sessionId) {
    return buildWorkoutSummary(sampleSession, 2);
  },
};

export const nutritionRepository: NutritionRepository = {
  async listMealsForDay() {
    return mealsToday;
  },
  async getCalorieGoal(_userId, mode) {
    const goal = calorieGoals.find((item) => item.mode === mode);
    if (!goal) {
      throw new Error(`Calorie goal not found: ${mode}`);
    }
    return goal;
  },
};

export const groupRepository: GroupRepository = {
  async getViewer() {
    return viewer;
  },
  async listGroups() {
    return friendGroups;
  },
  async listVisibleMembers() {
    return friends;
  },
};

export const bodyRepository: BodyRepository = {
  async listWeightEntries() {
    return weightEntries;
  },
  async listExerciseDates() {
    return exerciseDates;
  },
};
