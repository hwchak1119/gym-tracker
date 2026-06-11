import { Text, View } from 'react-native';

type CalendarHeatmapProps = {
  exerciseDates: string[];
};

const days = Array.from({ length: 30 }, (_, index) => index + 1);

export function CalendarHeatmap({ exerciseDates }: CalendarHeatmapProps) {
  const exercisedDays = new Set(exerciseDates.map((date) => Number(date.split('-')[2])));

  return (
    <View className="mt-4 flex-row flex-wrap gap-2">
      {days.map((day) => {
        const active = exercisedDays.has(day);
        const today = day === 9;

        return (
          <View
            key={day}
            className={`h-9 w-9 items-center justify-center rounded-2xl ${
              active ? 'bg-flame' : today ? 'border border-flame bg-cream' : 'bg-mist'
            }`}
          >
            <Text className={`text-xs font-bold ${active ? 'text-white' : 'text-black/45'}`}>{day}</Text>
          </View>
        );
      })}
    </View>
  );
}
