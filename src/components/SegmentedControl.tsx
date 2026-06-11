import { Pressable, Text, View } from 'react-native';

type Option<T extends string> = {
  label: string;
  value: T;
};

type SegmentedControlProps<T extends string> = {
  options: Option<T>[];
  selected: T;
  onChange: (value: T) => void;
};

export function SegmentedControl<T extends string>({
  options,
  selected,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <View className="flex-row rounded-full bg-mist p-1">
      {options.map((option) => {
        const active = option.value === selected;

        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            className={`min-h-9 flex-1 items-center justify-center rounded-full px-3 ${active ? 'bg-ink' : ''}`}
          >
            <Text className={`text-xs font-bold ${active ? 'text-white' : 'text-black/45'}`}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
