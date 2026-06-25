import type { SvgProps } from 'react-native-svg';
import * as React from 'react';
import Svg, { Circle, Line, Path } from 'react-native-svg';

export function Gamepad({ color = '#000', ...props }: SvgProps) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
      <Line
        x1={6}
        y1={11}
        x2={10}
        y2={11}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Line
        x1={8}
        y1={9}
        x2={8}
        y2={13}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Circle cx={15} cy={12} r={1} fill={color} />
      <Circle cx={18} cy={10} r={1} fill={color} />
      <Path
        d="M17.32 5H6.68a4 4 0 0 0-3.92 3.2L1.46 14.6A2.5 2.5 0 0 0 6.3 16l.7-1.7a2 2 0 0 1 1.85-1.3h6.3a2 2 0 0 1 1.85 1.3l.7 1.7a2.5 2.5 0 0 0 4.84-1.4l-1.3-6.4A4 4 0 0 0 17.32 5z"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
