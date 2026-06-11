import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Send } from 'lucide-react-native';
import { useMemo } from 'react';
import { Pressable, Share, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppCard } from '@/components/AppCard';
import { HelicopterIllustration } from '@/components/HelicopterIllustration';
import { routines } from '@/data/mockData';
import { useAuth } from '@/lib/AuthContext';
import { isSupabaseConfigured } from '@/lib/supabase';
import type { RoutineType, WorkoutSet } from '@/domain/models';
import { buildWorkoutSummary } from '@/services/workoutSummary';

export default function WorkoutSummaryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { username, userId } = useAuth();

  const { routine: routineParam, sets: setsParam, startedAt, completedAt } =
    useLocalSearchParams<{
      routine: RoutineType;
      sets?: string;
      startedAt?: string;
      completedAt?: string;
    }>();

  const routine = routines.find((item) => item.type === routineParam) ?? routines[0];

  const sets = useMemo<WorkoutSet[]>(() => {
    if (!setsParam) return [];
    try { return JSON.parse(setsParam); } catch { return []; }
  }, [setsParam]);

  const summary = buildWorkoutSummary(
    {
      id: 'session-current',
      userId,
      routineId: routine.id,
      startedAt: startedAt ?? new Date().toISOString(),
      completedAt: completedAt ?? new Date().toISOString(),
      sets,
    },
    routine.exercises.length,
  );

  const displayName = username || 'You';

  async function shareSummary() {
    await Share.share({
      message:
        `${displayName} just finished ${routine.title}!\n\n` +
        `💪 ${summary.totalWeightKg.toLocaleString()} kg lifted in ${summary.durationMinutes} min\n` +
        `${summary.comparisonTitle}`,
    });
  }

  return (
    <View className="flex-1 bg-mist px-5 pb-8" style={{ paddingTop: insets.top + 16 }}>
      <Pressable
        onPress={() => router.replace('/')}
        className="h-11 w-11 items-center justify-center rounded-full bg-white"
      >
        <ArrowLeft color="#111111" size={22} />
      </Pressable>

      <View className="flex-1 justify-center" style={{ gap: 16 }}>
        {/* Result card */}
        <AppCard className="items-center bg-ink">
          <Text className="text-xs font-black uppercase tracking-widest text-white/45">
            Routine complete
          </Text>
          <Text className="mt-3 text-center text-3xl font-black text-white">
            {summary.comparisonTitle}
          </Text>
          <View className="my-5">
            <HelicopterIllustration />
          </View>
          <View className="w-full flex-row" style={{ gap: 12 }}>
            <View className="flex-1 rounded-[24px] bg-white/10 p-4">
              <Text className="text-xs font-bold text-white/45">Total weight</Text>
              <Text className="mt-1 text-2xl font-black text-white">
                {summary.totalWeightKg.toLocaleString()} kg
              </Text>
            </View>
            <View className="flex-1 rounded-[24px] bg-white/10 p-4">
              <Text className="text-xs font-bold text-white/45">Duration</Text>
              <Text className="mt-1 text-2xl font-black text-white">
                {summary.durationMinutes} min
              </Text>
            </View>
          </View>
        </AppCard>

        {/* Save status */}
        <AppCard>
          <Text className="text-sm font-bold text-black/45">Session saved</Text>
          <Text className="mt-1 text-2xl font-black text-ink">{routine.title} workout</Text>
          <Text className="mt-2 text-sm font-semibold leading-5 text-black/50">
            {sets.length} sets ·{' '}
            {isSupabaseConfigured ? 'Synced to Supabase' : 'Saved offline — will sync when connected'}
          </Text>
        </AppCard>

        {/* Share */}
        <Pressable
          onPress={shareSummary}
          className="h-16 flex-row items-center justify-center rounded-[26px] bg-flame"
          style={{ gap: 12 }}
        >
          <Send color="#ffffff" size={22} />
          <Text className="text-base font-black text-white">Share result to friends</Text>
        </Pressable>
      </View>
    </View>
  );
}
