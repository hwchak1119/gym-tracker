import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Check, ChevronRight, Dumbbell } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppCard } from '@/components/AppCard';
import { ExerciseIllustration } from '@/components/ExerciseIllustration';
import { RestTimer } from '@/components/RestTimer';
import { routines } from '@/data/mockData';
import type { RoutineType, WorkoutSet } from '@/domain/models';
import { useAuth } from '@/lib/AuthContext';
import { saveCompletedSession } from '@/repositories/supabaseWorkoutRepository';

const REST_SECONDS = 60;

export default function WorkoutExerciseScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { userId, username } = useAuth();
  const { routine: routineParam } = useLocalSearchParams<{ routine: RoutineType }>();
  const routine = useMemo(
    () => routines.find((item) => item.type === routineParam) ?? routines[0],
    [routineParam],
  );

  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [weight, setWeight] = useState('60');
  const [reps, setReps] = useState('8');
  const [timerSeconds, setTimerSeconds] = useState<number | null>(null);
  const [sets, setSets] = useState<WorkoutSet[]>([]);
  const [sessionStartedAt] = useState(() => new Date().toISOString());

  const exercise = routine.exercises[exerciseIndex];
  const isLastExercise = exerciseIndex === routine.exercises.length - 1;
  const currentExerciseSets = sets.filter((s) => s.exerciseId === exercise.id);
  const setNumber = currentExerciseSets.length + 1;

  const handleTimerTick = useCallback((next: number) => {
    setTimerSeconds(next);
  }, []);

  const handleTimerDismiss = useCallback(() => {
    setTimerSeconds(null);
  }, []);

  function logSet() {
    const nextSet: WorkoutSet = {
      id: `set-${Date.now()}`,
      exerciseId: exercise.id,
      weightKg: Number(weight) || 0,
      reps: Number(reps) || 0,
      completedAt: new Date().toISOString(),
    };
    setSets((prev) => [...prev, nextSet]);
    setTimerSeconds(REST_SECONDS);
  }

  async function finishExercise() {
    const allSets = sets;

    if (isLastExercise) {
      const completedAt = new Date().toISOString();
      const session = {
        id: `session-${Date.now()}`,
        userId,
        routineId: routine.id,
        startedAt: sessionStartedAt,
        completedAt,
        sets: allSets,
      };

      // Fire-and-forget Supabase save — don't block navigation
      void saveCompletedSession(session, routine);

      router.push({
        pathname: '/workout/summary',
        params: {
          routine: routine.type,
          sets: JSON.stringify(allSets),
          startedAt: sessionStartedAt,
          completedAt,
        },
      });
      return;
    }

    setExerciseIndex((i) => i + 1);
    setTimerSeconds(null);
  }

  return (
    <View className="flex-1 bg-mist" style={{ paddingTop: insets.top + 16 }}>
      {/* Header */}
      <View className="mb-4 flex-row items-center justify-between px-5">
        <Pressable
          onPress={() => router.back()}
          className="h-11 w-11 items-center justify-center rounded-full bg-white"
        >
          <ArrowLeft color="#111111" size={22} />
        </Pressable>
        <View className="rounded-full bg-white px-4 py-2">
          <Text className="text-sm font-black text-ink">
            {exerciseIndex + 1} / {routine.exercises.length}
          </Text>
        </View>
      </View>

      {/* Scrollable body */}
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-6"
        contentContainerStyle={{ rowGap: 16 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Exercise info */}
        <AppCard className="items-center">
          <Text className="text-xs font-black uppercase tracking-widest text-flame">
            {routine.title} routine
          </Text>
          <Text className="mt-2 text-center text-3xl font-black text-ink">{exercise.name}</Text>
          <Text className="mt-1 text-center text-sm font-semibold text-black/45">
            {exercise.suggestedSets} sets × {exercise.suggestedReps} reps
          </Text>
          <View className="mt-5">
            <ExerciseIllustration illustration={exercise.illustration} />
          </View>
          <Text className="mt-4 text-center text-sm font-semibold leading-6 text-black/55">
            {exercise.coachingCue}
          </Text>
        </AppCard>

        {/* Previous sets — improved layout */}
        {currentExerciseSets.length > 0 && (
          <AppCard>
            <Text className="mb-3 text-xs font-black uppercase tracking-widest text-black/40">
              Previous sets
            </Text>
            {/* Column headers */}
            <View className="mb-1 flex-row px-1">
              <Text className="w-14 text-xs font-bold text-black/30">Set</Text>
              <Text className="flex-1 text-xs font-bold text-black/30">Weight</Text>
              <Text className="flex-1 text-xs font-bold text-black/30">Reps</Text>
            </View>
            <View style={{ gap: 6 }}>
              {currentExerciseSets.map((s, i) => (
                <View
                  key={s.id}
                  className="flex-row items-center rounded-2xl bg-mist px-4 py-3"
                >
                  <Text className="w-14 text-sm font-bold text-black/40">#{i + 1}</Text>
                  <Text className="flex-1 text-base font-black text-ink">{s.weightKg} kg</Text>
                  <Text className="flex-1 text-base font-black text-flame">{s.reps} reps</Text>
                </View>
              ))}
            </View>
          </AppCard>
        )}

        {/* Log set */}
        <AppCard>
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-sm font-bold text-black/45">Current set</Text>
              <Text className="mt-1 text-3xl font-black text-ink">Set {setNumber}</Text>
            </View>
            <View className="rounded-2xl bg-cream p-3">
              <Dumbbell color="#ff7a30" size={26} />
            </View>
          </View>

          <View className="mt-5 flex-row" style={{ gap: 12 }}>
            <View className="flex-1">
              <Text className="mb-2 text-xs font-black uppercase tracking-widest text-black/40">
                Weight kg
              </Text>
              <TextInput
                value={weight}
                onChangeText={setWeight}
                keyboardType="decimal-pad"
                className="h-14 rounded-2xl bg-mist px-5 text-xl font-black text-ink"
              />
            </View>
            <View className="flex-1">
              <Text className="mb-2 text-xs font-black uppercase tracking-widest text-black/40">
                Reps
              </Text>
              <TextInput
                value={reps}
                onChangeText={setReps}
                keyboardType="number-pad"
                className="h-14 rounded-2xl bg-mist px-5 text-xl font-black text-ink"
              />
            </View>
          </View>

          <Pressable
            onPress={logSet}
            className="mt-4 h-14 flex-row items-center justify-center rounded-2xl bg-flame"
            style={{ gap: 8 }}
          >
            <Check color="#ffffff" size={20} strokeWidth={3} />
            <Text className="text-base font-black text-white">Done set</Text>
          </Pressable>
        </AppCard>

        {/* Next / Finish */}
        {!isLastExercise ? (
          <Pressable
            onPress={finishExercise}
            className="flex-row items-center justify-between rounded-2xl bg-ink px-5 py-4"
          >
            <Text className="font-bold text-white/55">Next exercise</Text>
            <View className="flex-row items-center" style={{ gap: 6 }}>
              <Text className="font-black text-white">
                {routine.exercises[exerciseIndex + 1]?.name}
              </Text>
              <ChevronRight color="#ffffff" size={18} />
            </View>
          </Pressable>
        ) : (
          <Pressable
            onPress={finishExercise}
            className="h-14 items-center justify-center rounded-2xl bg-ink"
          >
            <Text className="text-base font-black text-white">Finish & see summary</Text>
          </Pressable>
        )}
      </ScrollView>

      {/* Rest timer pinned at bottom */}
      {timerSeconds !== null && (
        <RestTimer
          seconds={timerSeconds}
          onTick={handleTimerTick}
          onDismiss={handleTimerDismiss}
          bottomInset={insets.bottom}
        />
      )}
    </View>
  );
}
