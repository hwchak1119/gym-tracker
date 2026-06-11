import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Flame, Plus, Salad } from 'lucide-react-native';

import { AppCard } from '@/components/AppCard';
import { mealsToday } from '@/data/mockData';

export default function NutritionScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View className="flex-1 bg-mist">
      <ScrollView contentContainerClassName="px-5 pb-32" contentContainerStyle={{ paddingTop: insets.top + 16, rowGap: 16 }} showsVerticalScrollIndicator={false}>
        <View>
          <Text className="text-sm font-semibold text-black/45">Shared with your group</Text>
          <Text className="mt-1 text-4xl font-black text-ink">Food log</Text>
        </View>

        <AppCard className="bg-cream">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-sm font-bold text-black/45">Protein today</Text>
              <Text className="mt-1 text-4xl font-black text-ink">80g</Text>
            </View>
            <Salad color="#ff7a30" size={42} />
          </View>
        </AppCard>

        {mealsToday.map((meal) => (
          <AppCard key={meal.id}>
            <View className="flex-row items-center justify-between">
              <View className="flex-1 pr-4">
                <Text className="text-lg font-black text-ink">{meal.title}</Text>
                <Text className="mt-1 text-sm font-semibold text-black/45">{meal.proteinGrams}g protein</Text>
              </View>
              <View className="items-end">
                <Flame color="#ff7a30" size={18} />
                <Text className="mt-1 text-xl font-black text-ink">{meal.calories}</Text>
              </View>
            </View>
          </AppCard>
        ))}

        <View className="h-14 flex-row items-center justify-center rounded-[22px] bg-ink">
          <Plus color="#ffffff" size={20} />
          <Text className="ml-2 font-black text-white">Add meal</Text>
        </View>
      </ScrollView>
    </View>
  );
}
