import { Text, View } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';

import type { ExerciseIllustration as ExerciseIllustrationModel } from '@/domain/models';

type ExerciseIllustrationProps = {
  illustration: ExerciseIllustrationModel;
  size?: number;
};

export function ExerciseIllustration({ illustration, size = 168 }: ExerciseIllustrationProps) {
  return (
    <View
      className="items-center justify-center overflow-hidden rounded-[30px] bg-cream"
      style={{ height: size, width: size }}
    >
      <Svg width={size} height={size} viewBox="0 0 168 168">
        <Circle cx="84" cy="84" r="70" fill={illustration.accentColor} opacity="0.14" />
        <Circle cx="84" cy="58" r="19" fill="#111111" />
        <Path d="M54 103 C65 78, 99 78, 110 103" stroke="#111111" strokeWidth="12" strokeLinecap="round" />
        <Line x1="42" y1="94" x2="126" y2="94" stroke={illustration.accentColor} strokeWidth="10" strokeLinecap="round" />
        <Circle cx="38" cy="94" r="10" fill="#111111" />
        <Circle cx="130" cy="94" r="10" fill="#111111" />
      </Svg>
      <View className="absolute bottom-5 rounded-full bg-white px-4 py-2 shadow-sm">
        <Text className="text-base font-black text-ink">{illustration.value}</Text>
      </View>
    </View>
  );
}
