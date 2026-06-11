import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronRight, History, LogOut, Trophy } from 'lucide-react-native';

import { AppCard } from '@/components/AppCard';
import { useAuth } from '@/lib/AuthContext';
import { isSupabaseConfigured } from '@/lib/supabase';
import { viewer } from '@/data/mockData';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { username, userId, signOut } = useAuth();

  // Use real username when logged in, fall back to mock display name
  const displayName = username || viewer.displayName;
  const initial = displayName.slice(0, 1).toUpperCase();

  return (
    <View className="flex-1 bg-mist">
      <ScrollView
        contentContainerClassName="px-5 pb-32"
        contentContainerStyle={{ paddingTop: insets.top + 16, rowGap: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-sm font-semibold text-black/45">Profile</Text>
            <Text className="mt-1 text-4xl font-black text-ink">{displayName}</Text>
          </View>
        </View>

        {/* Avatar card */}
        <AppCard className="items-center bg-ink">
          <View className="h-24 w-24 items-center justify-center rounded-[34px] bg-flame">
            <Text className="text-4xl font-black text-white">{initial}</Text>
          </View>
          <Text className="mt-5 text-3xl font-black text-white">{viewer.currentWeightKg} kg</Text>
          <Text className="mt-1 text-sm font-bold text-white/45">
            Goal weight {viewer.goalWeightKg} kg
          </Text>
          {isSupabaseConfigured && (
            <Text className="mt-2 text-xs font-semibold text-white/30">
              {userId !== 'user-local' ? `ID: ${userId.slice(0, 8)}…` : 'Local mode'}
            </Text>
          )}
        </AppCard>

        {/* History button */}
        <Pressable onPress={() => router.push('/history')}>
          <AppCard>
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center" style={{ gap: 14 }}>
                <View className="h-12 w-12 items-center justify-center rounded-2xl bg-cream">
                  <History color="#ff7a30" size={22} />
                </View>
                <View>
                  <Text className="text-base font-black text-ink">Workout History</Text>
                  <Text className="text-sm font-semibold text-black/45">View past routines</Text>
                </View>
              </View>
              <ChevronRight color="#a5a5a8" size={20} />
            </View>
          </AppCard>
        </Pressable>

        {/* Achievement */}
        <AppCard>
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-sm font-bold text-black/45">Achievement</Text>
              <Text className="mt-1 text-2xl font-black text-ink">First shared workout</Text>
            </View>
            <Trophy color="#ff7a30" size={34} />
          </View>
        </AppCard>

        {/* Sign out — only shown when Supabase is configured */}
        {isSupabaseConfigured && (
          <Pressable
            onPress={signOut}
            className="h-14 flex-row items-center justify-center rounded-2xl bg-white"
            style={{ gap: 10 }}
          >
            <LogOut color="#ff7a30" size={20} />
            <Text className="text-base font-black text-flame">Sign out</Text>
          </Pressable>
        )}
      </ScrollView>
    </View>
  );
}
