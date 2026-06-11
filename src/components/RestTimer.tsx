import { useEffect, useRef } from 'react';
import { Pressable, Text, View } from 'react-native';
import { CheckCircle, Clock } from 'lucide-react-native';

type RestTimerProps = {
  seconds: number;
  onTick: (next: number) => void;
  onDismiss: () => void;
  bottomInset?: number;
};

export function RestTimer({ seconds, onTick, onDismiss, bottomInset = 0 }: RestTimerProps) {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Real countdown using setInterval
  useEffect(() => {
    if (seconds <= 0) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      onTick(seconds - 1);
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [seconds, onTick]);

  const isDone = seconds <= 0;

  return (
    <View
      className="mx-4 mb-2 overflow-hidden rounded-[28px] bg-ink"
      style={{ paddingBottom: bottomInset > 0 ? bottomInset : 16 }}
    >
      {isDone ? (
        /* ── Rest done state ── */
        <View className="items-center px-5 pt-5">
          <CheckCircle color="#ff7a30" size={44} strokeWidth={1.5} />
          <Text className="mt-3 text-xl font-black text-white">Rest done!</Text>
          <Text className="mt-1 text-sm font-semibold text-white/45">Time to crush the next set</Text>
          <Pressable
            onPress={onDismiss}
            className="mt-4 h-13 w-full items-center justify-center rounded-2xl bg-flame"
            style={{ height: 52 }}
          >
            <Text className="text-base font-black text-white">Continue</Text>
          </Pressable>
        </View>
      ) : (
        /* ── Active countdown state ── */
        <View className="items-center px-5 pt-5">
          <View className="flex-row items-center" style={{ gap: 8 }}>
            <Clock color="#ff7a30" size={20} />
            <Text className="text-sm font-bold text-white/55">Rest time</Text>
          </View>
          <Text className="mt-2 font-black text-white" style={{ fontSize: 64, lineHeight: 72 }}>
            {seconds}s
          </Text>
          {/* +5 / -5 buttons */}
          <View className="mt-3 flex-row" style={{ gap: 12 }}>
            <Pressable
              onPress={() => onTick(Math.max(0, seconds - 5))}
              className="flex-1 items-center justify-center rounded-2xl bg-white/10"
              style={{ height: 44 }}
            >
              <Text className="text-base font-black text-white">−5s</Text>
            </Pressable>
            <Pressable
              onPress={() => onTick(seconds + 5)}
              className="flex-1 items-center justify-center rounded-2xl bg-white/10"
              style={{ height: 44 }}
            >
              <Text className="text-base font-black text-white">+5s</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}
