import type {
  BodyWeightEntry,
  CalorieGoal,
  FriendGroup,
  MealEntry,
  NutritionMode,
  Routine,
  RoutineType,
  UserProfile,
  WorkoutSession,
  WorkoutSet,
  WorkoutSummary,
} from './models';

export type WorkoutRepository = {
  listRoutines(): Promise<Routine[]>;
  getRoutine(type: RoutineType): Promise<Routine>;
  createSession(userId: string, routineId: string): Promise<WorkoutSession>;
  addSet(sessionId: string, set: Omit<WorkoutSet, 'id' | 'completedAt'>): Promise<WorkoutSet>;
  completeSession(sessionId: string): Promise<WorkoutSummary>;
};

export type NutritionRepository = {
  listMealsForDay(userId: string, isoDate: string): Promise<MealEntry[]>;
  getCalorieGoal(userId: string, mode: NutritionMode): Promise<CalorieGoal>;
};

export type GroupRepository = {
  getViewer(): Promise<UserProfile>;
  listGroups(userId: string): Promise<FriendGroup[]>;
  listVisibleMembers(groupId: string): Promise<UserProfile[]>;
};

export type BodyRepository = {
  listWeightEntries(userId: string): Promise<BodyWeightEntry[]>;
  listExerciseDates(userId: string): Promise<string[]>;
};
