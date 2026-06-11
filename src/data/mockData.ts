import type {
  BodyWeightEntry,
  CalorieGoal,
  FriendGroup,
  MealEntry,
  Routine,
  UserProfile,
  WorkoutSession,
} from '@/domain/models';

export const viewer: UserProfile = {
  id: 'user-hurray',
  displayName: 'Hurray',
  goalWeightKg: 72,
  currentWeightKg: 75.4,
};

export const friends: UserProfile[] = [
  viewer,
  { id: 'user-joy', displayName: 'Joy', goalWeightKg: 54, currentWeightKg: 56.1 },
  { id: 'user-alex', displayName: 'Alex', goalWeightKg: 80, currentWeightKg: 82.5 },
];

export const friendGroups: FriendGroup[] = [
  { id: 'group-main', name: 'Cutting Club', ownerUserId: viewer.id },
];

export const calorieGoals: CalorieGoal[] = [
  { userId: viewer.id, mode: 'cutting', targetCalories: 1850 },
  { userId: viewer.id, mode: 'maintain', targetCalories: 2350 },
  { userId: viewer.id, mode: 'bulking', targetCalories: 2850 },
];

export const mealsToday: MealEntry[] = [
  {
    id: 'meal-1',
    userId: viewer.id,
    eatenAt: '2026-06-09T08:10:00.000+08:00',
    title: 'Greek yogurt, berries, oats',
    calories: 420,
    proteinGrams: 32,
  },
  {
    id: 'meal-2',
    userId: viewer.id,
    eatenAt: '2026-06-09T12:45:00.000+08:00',
    title: 'Chicken rice with extra greens',
    calories: 690,
    proteinGrams: 48,
  },
];

export const weightEntries: BodyWeightEntry[] = [
  { id: 'w1', userId: viewer.id, measuredAt: '2026-06-01', weightKg: 76.2 },
  { id: 'w2', userId: viewer.id, measuredAt: '2026-06-03', weightKg: 75.9 },
  { id: 'w3', userId: viewer.id, measuredAt: '2026-06-05', weightKg: 75.6 },
  { id: 'w4', userId: viewer.id, measuredAt: '2026-06-07', weightKg: 75.7 },
  { id: 'w5', userId: viewer.id, measuredAt: '2026-06-09', weightKg: 75.4 },
  { id: 'w6', userId: viewer.id, measuredAt: '2026-03-01', weightKg: 79.1 },
  { id: 'w7', userId: viewer.id, measuredAt: '2026-04-01', weightKg: 78.0 },
  { id: 'w8', userId: viewer.id, measuredAt: '2026-05-01', weightKg: 76.8 },
];

export const exerciseDates = [
  '2026-06-01',
  '2026-06-02',
  '2026-06-04',
  '2026-06-06',
  '2026-06-09',
  '2026-06-12',
  '2026-06-15',
];

export const routines: Routine[] = [
  {
    id: 'routine-chest',
    type: 'chest',
    title: 'Chest',
    description: 'Press strength with a clean pump finisher.',
    exercises: [
      {
        id: 'bench-press',
        name: 'Barbell Bench Press',
        muscleGroup: 'Chest',
        illustration: { kind: 'emoji', value: 'BP', accentColor: '#ff7a30' },
        coachingCue: 'Keep shoulder blades tucked and drive the bar straight up.',
        suggestedSets: 4,
        suggestedReps: '6-8',
      },
      {
        id: 'incline-dumbbell',
        name: 'Incline Dumbbell Press',
        muscleGroup: 'Upper chest',
        illustration: { kind: 'emoji', value: 'ID', accentColor: '#111111' },
        coachingCue: 'Lower slowly and keep elbows just below shoulder level.',
        suggestedSets: 3,
        suggestedReps: '8-10',
      },
      {
        id: 'cable-fly',
        name: 'Cable Fly',
        muscleGroup: 'Chest',
        illustration: { kind: 'emoji', value: 'CF', accentColor: '#2f80ed' },
        coachingCue: 'Hug forward and pause when hands meet.',
        suggestedSets: 3,
        suggestedReps: '12-15',
      },
    ],
  },
  {
    id: 'routine-back',
    type: 'back',
    title: 'Back',
    description: 'Pull heavy, then build width and control.',
    exercises: [
      {
        id: 'lat-pulldown',
        name: 'Lat Pulldown',
        muscleGroup: 'Lats',
        illustration: { kind: 'emoji', value: 'LP', accentColor: '#ff7a30' },
        coachingCue: 'Pull elbows to ribs and keep the chest proud.',
        suggestedSets: 4,
        suggestedReps: '8-10',
      },
      {
        id: 'seated-row',
        name: 'Seated Cable Row',
        muscleGroup: 'Mid back',
        illustration: { kind: 'emoji', value: 'SR', accentColor: '#111111' },
        coachingCue: 'Pause with handles close and avoid leaning back.',
        suggestedSets: 3,
        suggestedReps: '10-12',
      },
    ],
  },
  {
    id: 'routine-legs',
    type: 'legs',
    title: 'Legs',
    description: 'Squat pattern, hinge, and quad finisher.',
    exercises: [
      {
        id: 'back-squat',
        name: 'Back Squat',
        muscleGroup: 'Legs',
        illustration: { kind: 'emoji', value: 'SQ', accentColor: '#ff7a30' },
        coachingCue: 'Brace hard, sit between hips, and push the floor away.',
        suggestedSets: 4,
        suggestedReps: '5-8',
      },
      {
        id: 'romanian-deadlift',
        name: 'Romanian Deadlift',
        muscleGroup: 'Hamstrings',
        illustration: { kind: 'emoji', value: 'RD', accentColor: '#111111' },
        coachingCue: 'Hinge until hamstrings stretch, then stand tall.',
        suggestedSets: 3,
        suggestedReps: '8-10',
      },
    ],
  },
  {
    id: 'routine-full-body',
    type: 'full-body',
    title: 'Full Body',
    description: 'Efficient compound session for busy days.',
    exercises: [
      {
        id: 'deadlift',
        name: 'Deadlift',
        muscleGroup: 'Posterior chain',
        illustration: { kind: 'emoji', value: 'DL', accentColor: '#ff7a30' },
        coachingCue: 'Bar close, lats tight, and stand with hips through.',
        suggestedSets: 3,
        suggestedReps: '4-6',
      },
      {
        id: 'push-press',
        name: 'Push Press',
        muscleGroup: 'Shoulders',
        illustration: { kind: 'emoji', value: 'PP', accentColor: '#111111' },
        coachingCue: 'Dip vertically and punch overhead.',
        suggestedSets: 3,
        suggestedReps: '6-8',
      },
    ],
  },
  {
    id: 'routine-others',
    type: 'others',
    title: 'Others',
    description: 'Accessories, core, or anything you want to log.',
    exercises: [
      {
        id: 'plank',
        name: 'Weighted Plank',
        muscleGroup: 'Core',
        illustration: { kind: 'emoji', value: 'PL', accentColor: '#ff7a30' },
        coachingCue: 'Ribs down, glutes tight, and breathe calmly.',
        suggestedSets: 3,
        suggestedReps: '45 sec',
      },
    ],
  },
];

export const sampleSession: WorkoutSession = {
  id: 'session-sample',
  userId: viewer.id,
  routineId: 'routine-back',
  startedAt: '2026-06-09T18:05:00.000+08:00',
  completedAt: '2026-06-09T18:52:00.000+08:00',
  sets: [
    { id: 'set-1', exerciseId: 'lat-pulldown', weightKg: 55, reps: 10, completedAt: '2026-06-09T18:10:00.000+08:00' },
    { id: 'set-2', exerciseId: 'lat-pulldown', weightKg: 60, reps: 8, completedAt: '2026-06-09T18:15:00.000+08:00' },
    { id: 'set-3', exerciseId: 'seated-row', weightKg: 50, reps: 12, completedAt: '2026-06-09T18:34:00.000+08:00' },
  ],
};
