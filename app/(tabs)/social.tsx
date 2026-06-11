import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Dumbbell, Salad, UserPlus, UsersRound } from 'lucide-react-native';

import { AppCard } from '@/components/AppCard';
import { friends as mockFriends } from '@/data/mockData';
import type { UserProfile } from '@/domain/models';

export default function SocialScreen() {
  const insets = useSafeAreaInsets();

  // Start empty to demonstrate the empty state — swap to mockFriends to show the list
  const [friends] = useState<UserProfile[]>([]);

  const hasFriends = friends.length > 0;

  return (
    <View className="flex-1 bg-mist">
      <ScrollView
        contentContainerClassName="px-5 pb-32"
        contentContainerStyle={{ paddingTop: insets.top + 16, rowGap: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="flex-row items-start justify-between">
          <View>
            <Text className="text-sm font-semibold text-black/45">Cutting Club</Text>
            <Text className="mt-1 text-4xl font-black text-ink">Friends</Text>
          </View>
          <View
            className="h-11 w-11 items-center justify-center rounded-full bg-white"
          >
            <UsersRound color="#ff7a30" size={20} />
          </View>
        </View>

        {/* Empty state */}
        {!hasFriends && (
          <AppCard>
            <View className="items-center py-6" style={{ gap: 12 }}>
              <View
                className="h-16 w-16 items-center justify-center rounded-[24px] bg-cream"
              >
                <UsersRound color="#ff7a30" size={30} />
              </View>
              <Text className="text-center text-xl font-black text-ink">
                No friends yet
              </Text>
              <Text className="text-center text-sm font-semibold leading-5 text-black/45">
                Add friends to see their workouts and cheer each other on.
              </Text>
              <Pressable
                className="mt-2 flex-row items-center justify-center rounded-2xl bg-flame"
                style={{ height: 52, width: '100%', gap: 8 }}
              >
                <UserPlus color="#ffffff" size={20} />
                <Text className="text-base font-black text-white">+ Add friend</Text>
              </Pressable>
            </View>
          </AppCard>
        )}

        {/* Friend list */}
        {hasFriends && (
          <>
            <AppCard className="bg-ink">
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-sm font-bold text-white/45">Group visibility</Text>
                  <Text className="mt-1 text-3xl font-black text-white">Everyone can cheer</Text>
                </View>
                <UsersRound color="#ff7a30" size={34} />
              </View>
            </AppCard>

            {friends.map((friend, index) => (
              <AppCard key={friend.id}>
                <View className="flex-row items-center" style={{ gap: 14 }}>
                  <View className="h-14 w-14 items-center justify-center rounded-3xl bg-cream">
                    <Text className="text-xl font-black text-flame">
                      {friend.displayName.slice(0, 1)}
                    </Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-lg font-black text-ink">{friend.displayName}</Text>
                    <Text className="mt-1 text-sm font-semibold text-black/45">
                      {friend.currentWeightKg} kg current
                    </Text>
                  </View>
                  {index % 2 === 0
                    ? <Dumbbell color="#ff7a30" size={22} />
                    : <Salad color="#ff7a30" size={22} />}
                </View>
              </AppCard>
            ))}

            {/* Add friend button at bottom of list */}
            <Pressable
              className="flex-row items-center justify-center rounded-2xl bg-white"
              style={{ height: 52, gap: 8 }}
            >
              <UserPlus color="#ff7a30" size={20} />
              <Text className="text-base font-black text-flame">+ Add friend</Text>
            </Pressable>
          </>
        )}
      </ScrollView>
    </View>
  );
}
