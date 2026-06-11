export type RoutineType = 'chest' | 'back' | 'legs' | 'full-body' | 'others';

export type NutritionMode = 'cutting' | 'maintain' | 'bulking';

export type UserProfile = {
  id: string;
  displayName: string;
  avatarUrl?: string;
  goalWeightKg: number;
  currentWeightKg: number;
};

export type FriendGroup = {
  id: string;
  name: string;
  ownerUserId: string;
};

export type GroupMember = {
  groupId: string;
  userId: string;
  role: 'owner' | 'member';
};

export type MealEntry = {
  id: string;
  userId: string;
  eatenAt: string;
  title: string;
  calories: number;
  proteinGrams: number;
};

export type CalorieGoal = {
  userId: string;
  mode: NutritionMode;
  targetCalories: number;
};

export type Exercise = {
  id: string;
  name: string;
  muscleGroup: string;
  illustration: ExerciseIllustration;
  coachingCue: string;
  suggestedSets: number;
  suggestedReps: string;
};

export type ExerciseIllustration = {
  kind: 'emoji' | 'line';
  value: string;
  accentColor: string;
};

export type Routine = {
  id: string;
  type: RoutineType;
  title: string;
  description: string;
  exercises: Exercise[];
};

export type WorkoutSet = {
  id: string;
  exerciseId: string;
  weightKg: number;
  reps: number;
  completedAt: string;
};

export type WorkoutSession = {
  id: string;
  userId: string;
  routineId: string;
  startedAt: string;
  completedAt?: string;
  sets: WorkoutSet[];
};

export type WorkoutSummary = {
  totalWeightKg: number;
  durationMinutes: number;
  completedExerciseCount: number;
  comparisonTitle: string;
};

export type BodyWeightEntry = {
  id: string;
  userId: string;
  measuredAt: string;
  weightKg: number;
};
