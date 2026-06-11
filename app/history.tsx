import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Calendar, Clock, Dumbbell, RefreshCw } from 'lucide-react-native';

import { AppCard } from '@/components/AppCard';
import { isSupabaseConfigured } from '@/lib/supabase';
import { useAuth } from '@/lib/AuthContext';
import { listSessionHistory, type SessionHistoryItem } from '@/repositories/supabaseWorkoutRepository';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

export default function HistoryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { userId } = useAuth();
  const [sessions, setSessions] = useState<SessionHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  function load() {
    setLoading(true);
    setError('');
    listSessionHistory(userId)
      .then(setSessions)
      .catch(() => setError('Could not load history. Check your connection.'))
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, [userId]);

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
        <View className="flex-row items-center" style={{ gap: 12 }}>
          {!loading && (
            <Pressable
              onPress={load}
              className="h-11 w-11 items-center justify-center rounded-full bg-white"
            >
              <RefreshCw color="#111111" size={18} />
            </Pressable>
          )}
          <View>
            <Text className="text-right text-sm font-semibold text-black/45">Your records</Text>
            <Text className="text-right text-2xl font-black text-ink">History</Text>
          </View>
        </View>
      </View>

      <ScrollView
        contentContainerClassName="px-5 pb-10"
        contentContainerStyle={{ rowGap: 12 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Loading */}
        {loading && (
          <View className="items-center py-16" style={{ gap: 12 }}>
            <ActivityIndicator size="large" color="#ff7a30" />
            <Text className="text-sm font-semibold text-black/40">Loading history…</Text>
          </View>
        )}

        {/* Error */}
        {!loading && error ? (
          <AppCard>
            <View className="items-center py-6" style={{ gap: 12 }}>
              <Text className="text-center text-base font-bold text-red-500">{error}</Text>
              <Pressable
                onPress={load}
                className="h-12 rounded-2xl bg-flame px-6 items-center justify-center"
              >
                <Text className="font-black text-white">Retry</Text>
              </Pressable>
            </View>
          </AppCard>
        ) : null}

        {/* Supabase not configured */}
        {!loading && !error && !isSupabaseConfigured && sessions.length === 0 && (
          <AppCard>
            <View className="items-center py-6" style={{ gap: 8 }}>
              <Dumbbell color="#ff7a30" size={36} />
              <Text className="mt-2 text-center text-lg font-black text-ink">
                Supabase not connected
              </Text>
              <Text className="text-center text-sm font-semibold leading-5 text-black/45">
                Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to .env
              </Text>
            </View>
          </AppCard>
        )}

        {/* Empty state */}
        {!loading && !error && isSupabaseConfigured && sessions.length === 0 && (
          <AppCard>
            <View className="items-center py-8" style={{ gap: 8 }}>
              <Calendar color="#ff7a30" size={36} />
              <Text className="mt-2 text-center text-lg font-black text-ink">No workouts yet</Text>
              <Text className="text-center text-sm font-semibold text-black/45">
                Complete your first routine to see it here.
              </Text>
            </View>
          </AppCard>
        )}

        {/* Session list */}
        {sessions.map((session) => (
          <AppCard key={session.id}>
            <View className="flex-row items-start justify-between">
              <View className="flex-1 pr-3">
                <Text className="text-xs font-bold text-black/40">
                  {formatDate(session.startedAt)}
                </Text>
                <Text className="mt-1 text-xl font-black text-ink">{session.routineTitle}</Text>
                <View className="mt-2 flex-row" style={{ gap: 16 }}>
                  {session.durationMinutes != null && (
                    <View className="flex-row items-center" style={{ gap: 4 }}>
                      <Clock color="#a5a5a8" size={13} />
                      <Text className="text-xs font-bold text-black/45">
                        {session.durationMinutes} min
                      </Text>
                    </View>
                  )}
                  <View className="flex-row items-center" style={{ gap: 4 }}>
                    <Dumbbell color="#a5a5a8" size={13} />
                    <Text className="text-xs font-bold text-black/45">
                      {session.setCount} sets
                    </Text>
                  </View>
                </View>
              </View>
              {session.totalWeightKg != null && session.totalWeightKg > 0 && (
                <View className="items-end rounded-2xl bg-cream px-3 py-2">
                  <Text className="text-xs font-bold text-black/40">Lifted</Text>
                  <Text className="text-lg font-black text-flame">
                    {session.totalWeightKg.toLocaleString()} kg
                  </Text>
                </View>
              )}
            </View>
            <View className="mt-3 h-px bg-black/5" />
            <Text className="mt-2 text-xs font-semibold text-black/30">
              Started at {formatTime(session.startedAt)}
            </Text>
          </AppCard>
        ))}
      </ScrollView>
    </View>
  );
}
