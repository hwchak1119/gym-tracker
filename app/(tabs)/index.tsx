import { useCallback, useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect, useRouter } from 'expo-router';
import { ChevronDown, Dumbbell, Flame, Play, ShieldCheck, UsersRound } from 'lucide-react-native';

import { AppCard } from '@/components/AppCard';
import { CalendarHeatmap } from '@/components/CalendarHeatmap';
import { SegmentedControl } from '@/components/SegmentedControl';
import { TrendChart } from '@/components/TrendChart';
import type { NutritionMode } from '@/domain/models';
import { useAuth } from '@/lib/AuthContext';
import { getTodaySession, type SessionHistoryItem } from '@/repositories/supabaseWorkoutRepository';

const calorieModes: { label: string; value: NutritionMode }[] = [
  { label: 'Cutting', value: 'cutting' },
  { label: 'Maintain', value: 'maintain' },
  { label: 'Bulking', value: 'bulking' },
];

const weightEntriesAll = [
  { id: 'w1', userId: 'user-hurray', measuredAt: '2026-06-01', weightKg: 76.2 },
  { id: 'w2', userId: 'user-hurray', measuredAt: '2026-06-03', weightKg: 75.9 },
  { id: 'w3', userId: 'user-hurray', measuredAt: '2026-06-05', weightKg: 75.6 },
  { id: 'w4', userId: 'user-hurray', measuredAt: '2026-06-07', weightKg: 75.7 },
  { id: 'w5', userId: 'user-hurray', measuredAt: '2026-06-09', weightKg: 75.4 },
  { id: 'w6', userId: 'user-hurray', measuredAt: '2026-03-01', weightKg: 79.1 },
  { id: 'w7', userId: 'user-hurray', measuredAt: '2026-04-01', weightKg: 78.0 },
  { id: 'w8', userId: 'user-hurray', measuredAt: '2026-05-01', weightKg: 76.8 },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { userId, username } = useAuth();
  const [weightRange, setWeightRange] = useState<'month' | 'year'>('month');
  const [nutritionMode, setNutritionMode] = useState<NutritionMode>('cutting');
  const [todaySession, setTodaySession] = useState<SessionHistoryItem | null | 'loading'>('loading');

  useFocusEffect(
    useCallback(() => {
      getTodaySession(userId).then((s) => setTodaySession(s));
    }, [userId]),
  );

  const weightEntries = useMemo(
    () => (weightRange === 'month' ? weightEntriesAll.slice(0, 5) : weightEntriesAll),
    [weightRange],
  );

  const caloriesTarget = nutritionMode === 'cutting' ? 1850 : nutritionMode === 'maintain' ? 2350 : 2850;
  const caloriesEaten = 1110;
  const caloriesLeft = caloriesTarget - caloriesEaten;

  const todayLabel = new Date().toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short',
  });

  return (
    <View className="flex-1 bg-mist">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5"
        contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 120, rowGap: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Page title */}
        <View className="flex-row items-start justify-between">
          <View>
            <Text className="text-sm font-semibold text-black/45">{todayLabel}</Text>
            <Text className="mt-1 text-4xl font-black text-ink">
              {username ? `Hey, ${username}` : 'Gym Tracker'}
            </Text>
          </View>
          <View className="flex-row items-center rounded-full bg-white px-4 py-3" style={{ gap: 8 }}>
            <UsersRound color="#ff7a30" size={18} />
            <Text className="font-bold text-ink">3</Text>
          </View>
        </View>

        {/* ── Today's workout card ── */}
        {todaySession === 'loading' ? null : todaySession ? (
          /* Completed today */
          <AppCard className="bg-ink">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-xs font-bold uppercase text-white/45">Today's workout</Text>
                <Text className="mt-1 text-2xl font-black text-white">{todaySession.routineTitle}</Text>
                <Text className="mt-1 text-sm font-semibold text-white/55">
                  {todaySession.completedAt ? 'Completed' : 'In progress'} · {formatDate(todaySession.startedAt)}
                </Text>
              </View>
              <View className="rounded-2xl bg-flame p-3">
                <Dumbbell color="#ffffff" size={24} />
              </View>
            </View>
            <View className="mt-4 flex-row" style={{ gap: 10 }}>
              {todaySession.totalWeightKg != null && (
                <View className="flex-1 rounded-2xl bg-white/10 px-4 py-3">
                  <Text className="text-xs font-bold text-white/45">Lifted</Text>
                  <Text className="mt-1 text-xl font-black text-white">
                    {todaySession.totalWeightKg.toLocaleString()} kg
                  </Text>
                </View>
              )}
              {todaySession.durationMinutes != null && (
                <View className="flex-1 rounded-2xl bg-white/10 px-4 py-3">
                  <Text className="text-xs font-bold text-white/45">Duration</Text>
                  <Text className="mt-1 text-xl font-black text-white">
                    {todaySession.durationMinutes} min
                  </Text>
                </View>
              )}
            </View>
          </AppCard>
        ) : (
          /* No workout today */
          <AppCard>
            <View className="flex-row items-center justify-between">
              <View className="flex-1 pr-4">
                <Text className="text-xs font-bold uppercase text-black/40">Today</Text>
                <Text className="mt-1 text-xl font-black text-ink">No workout logged yet</Text>
                <Text className="mt-1 text-sm font-semibold leading-5 text-black/45">
                  Start a routine to track today's session.
                </Text>
              </View>
              <View className="rounded-2xl bg-mist p-3">
                <Dumbbell color="#a5a5a8" size={24} />
              </View>
            </View>
            <Pressable
              onPress={() => router.push('/workout')}
              className="mt-4 h-12 flex-row items-center justify-center rounded-2xl bg-flame"
              style={{ gap: 8 }}
            >
              <Play color="#ffffff" size={16} fill="#ffffff" />
              <Text className="text-base font-black text-white">Start exercise</Text>
            </Pressable>
          </AppCard>
        )}

        {/* ── Streak card ── */}
        <AppCard className="bg-ink">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-sm font-bold text-white/55">Current streak</Text>
              <Text className="mt-2 text-3xl font-black text-white">5 workout days</Text>
            </View>
            <View className="rounded-3xl bg-flame p-4">
              <Flame color="#ffffff" fill="#ffffff" size={28} />
            </View>
          </View>
          <View className="mt-5 flex-row" style={{ gap: 12 }}>
            <View className="flex-1 rounded-3xl bg-white/10 p-4">
              <Text className="text-xs font-bold text-white/45">Weight</Text>
              <Text className="mt-1 text-xl font-black text-white">75.4 kg</Text>
            </View>
            <View className="flex-1 rounded-3xl bg-white/10 p-4">
              <Text className="text-xs font-bold text-white/45">Goal</Text>
              <Text className="mt-1 text-xl font-black text-white">72 kg</Text>
            </View>
          </View>
        </AppCard>

        {/* ── Calendar card ── */}
        <AppCard>
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-sm font-bold text-black/45">Workout calendar</Text>
              <Text className="mt-1 text-2xl font-black text-ink">June activity</Text>
            </View>
            <ShieldCheck color="#ff7a30" size={24} />
          </View>
          <CalendarHeatmap
            exerciseDates={['2026-06-01','2026-06-02','2026-06-04','2026-06-06','2026-06-09','2026-06-12','2026-06-15']}
          />
        </AppCard>

        {/* ── Weight trend card ── */}
        <AppCard>
          <View className="flex-row items-start justify-between">
            <View>
              <Text className="text-sm font-bold text-black/45">Body weight</Text>
              <Text className="mt-1 text-3xl font-black text-ink">
                {weightEntries.at(-1)?.weightKg.toFixed(1)} kg
              </Text>
            </View>
            <ChevronDown color="#111111" size={22} />
          </View>
          <View className="mt-4">
            <TrendChart entries={weightEntries} />
          </View>
          <SegmentedControl
            options={[
              { label: 'This month', value: 'month' },
              { label: 'This year', value: 'year' },
            ]}
            selected={weightRange}
            onChange={setWeightRange}
          />
        </AppCard>

        {/* ── Calories card ── */}
        <AppCard>
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-sm font-bold text-black/45">Calories left today</Text>
              <Text className="mt-2 text-5xl font-black text-ink">{caloriesLeft}</Text>
              <Text className="mt-1 text-sm font-semibold text-black/45">
                {caloriesEaten} eaten of {caloriesTarget} kcal
              </Text>
            </View>
            <View className="h-24 w-24 items-center justify-center rounded-full bg-cream">
              <Flame color="#ff7a30" fill="#ff7a30" size={38} />
            </View>
          </View>
          <View className="mt-5">
            <SegmentedControl options={calorieModes} selected={nutritionMode} onChange={setNutritionMode} />
          </View>
        </AppCard>
      </ScrollView>
    </View>
  );
}
