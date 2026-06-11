import type { SvgProps } from 'react-native-svg';
import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

export function Filter({ color = '#000', ...props }: SvgProps) {
  return (
    <Svg width={24} height={24} fill="none" viewBox="0 0 24 24" {...props}>
      <Path
        d="M4 6h16M4 12h16M4 18h16"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Circle cx={9} cy={6} r={2} fill="#fff" stroke={color} strokeWidth={2} />
      <Circle cx={16} cy={12} r={2} fill="#fff" stroke={color} strokeWidth={2} />
      <Circle cx={10} cy={18} r={2} fill="#fff" stroke={color} strokeWidth={2} />
    </Svg>
  );
}
