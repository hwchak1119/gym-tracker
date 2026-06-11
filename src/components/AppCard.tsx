import type { PropsWithChildren } from 'react';
import { View } from 'react-native';

type AppCardProps = PropsWithChildren<{
  className?: string;
}>;

export function AppCard({ children, className = '' }: AppCardProps) {
  return (
    <View className={`rounded-[28px] border border-black/5 bg-white p-5 shadow-sm ${className}`}>
      {children}
    </View>
  );
}
