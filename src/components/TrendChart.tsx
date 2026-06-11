import Svg, { Circle, Path } from 'react-native-svg';

import type { BodyWeightEntry } from '@/domain/models';

type TrendChartProps = {
  entries: BodyWeightEntry[];
};

export function TrendChart({ entries }: TrendChartProps) {
  const width = 290;
  const height = 128;
  const padding = 18;
  const values = entries.map((entry) => entry.weightKg);
  const min = Math.min(...values) - 0.5;
  const max = Math.max(...values) + 0.5;

  const points = entries.map((entry, index) => {
    const x = padding + (index / Math.max(entries.length - 1, 1)) * (width - padding * 2);
    const normalized = (entry.weightKg - min) / Math.max(max - min, 1);
    const y = height - padding - normalized * (height - padding * 2);
    return { x, y };
  });

  const path = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
  const area = `${path} L ${points.at(-1)?.x ?? padding} ${height - padding} L ${padding} ${height - padding} Z`;

  return (
    <Svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
      <Path d={area} fill="#FF7A30" opacity="0.16" />
      <Path d={path} fill="none" stroke="#FF7A30" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((point) => (
        <Circle key={`${point.x}-${point.y}`} cx={point.x} cy={point.y} r="4.5" fill="#111111" />
      ))}
    </Svg>
  );
}
