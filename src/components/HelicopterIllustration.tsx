import Svg, { Circle, Ellipse, Line, Path, Rect } from 'react-native-svg';

type HelicopterIllustrationProps = {
  size?: number;
};

export function HelicopterIllustration({ size = 210 }: HelicopterIllustrationProps) {
  return (
    <Svg width={size} height={size * 0.62} viewBox="0 0 210 130">
      <Circle cx="104" cy="66" r="58" fill="#FF7A30" opacity="0.12" />
      <Line x1="43" y1="19" x2="157" y2="19" stroke="#111111" strokeWidth="7" strokeLinecap="round" />
      <Line x1="100" y1="19" x2="100" y2="35" stroke="#111111" strokeWidth="6" strokeLinecap="round" />
      <Ellipse cx="93" cy="67" rx="57" ry="31" fill="#111111" />
      <Path d="M132 63 L184 47 L188 67 L132 77 Z" fill="#111111" />
      <Circle cx="68" cy="63" r="14" fill="#FFFFFF" opacity="0.92" />
      <Rect x="72" y="94" width="62" height="7" rx="3.5" fill="#111111" />
      <Line x1="85" y1="89" x2="72" y2="103" stroke="#111111" strokeWidth="5" strokeLinecap="round" />
      <Line x1="121" y1="89" x2="134" y2="103" stroke="#111111" strokeWidth="5" strokeLinecap="round" />
      <Line x1="185" y1="39" x2="200" y2="75" stroke="#FF7A30" strokeWidth="5" strokeLinecap="round" />
      <Line x1="175" y1="74" x2="205" y2="41" stroke="#FF7A30" strokeWidth="5" strokeLinecap="round" />
    </Svg>
  );
}
