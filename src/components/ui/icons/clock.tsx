import type { SvgProps } from 'react-native-svg';
import * as React from 'react';
import Svg, { Circle, Polyline } from 'react-native-svg';

export function Clock({ color = '#000', ...props }: SvgProps) {
  return (
    <Svg width={24} height={24} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={2} {...props}>
      <Circle cx="12" cy="12" r="10" />
      <Polyline points="12 6 12 12 16 14" />
    </Svg>
  );
}
