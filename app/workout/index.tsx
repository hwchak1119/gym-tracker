import { useRouter } from 'expo-router';
import { ArrowLeft, Dumbbell } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppCard } from '@/components/AppCard';
import { routines } from '@/data/mockData';

export default function RoutinePickerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-mist">
      <ScrollView contentContainerClassName="px-5 pb-10" contentContainerStyle={{ paddingTop: insets.top + 16, rowGap: 16 }} showsVerticalScrollIndicator={false}>
        <Pressable onPress={() => router.back()} className="h-11 w-11 items-center justify-center rounded-full bg-white">
          <ArrowLeft color="#111111" size={22} />
        </Pressable>

        <View>
          <Text className="text-sm font-semibold text-black/45">Start gym activity</Text>
          <Text className="mt-1 text-4xl font-black text-ink">Choose today</Text>
        </View>

        {routines.map((routine) => (
          <Pressable
            key={routine.id}
            onPress={() => router.push({ pathname: '/workout/[routine]', params: { routine: routine.type } })}
          >
            <AppCard className="active:opacity-80">
              <View className="flex-row items-center gap-4">
                <View className="h-16 w-16 items-center justify-center rounded-[24px] bg-cream">
                  <Dumbbell color="#ff7a30" size={30} />
                </View>
                <View className="flex-1">
                  <Text className="text-2xl font-black text-ink">{routine.title}</Text>
                  <Text className="mt-1 text-sm font-semibold leading-5 text-black/45">{routine.description}</Text>
                </View>
                <Text className="text-sm font-black text-flame">{routine.exercises.length} moves</Text>
              </View>
            </AppCard>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
