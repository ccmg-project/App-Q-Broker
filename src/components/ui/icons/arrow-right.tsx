import type { SvgProps } from 'react-native-svg';
import * as React from 'react';
import Svg, { Line, Polyline } from 'react-native-svg';

export function ArrowRight({ color = '#000', ...props }: SvgProps) {
  return (
    <Svg width={24} height={24} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={2} {...props}>
      <Line x1="5" y1="12" x2="19" y2="12" />
      <Polyline points="12 5 19 12 12 19" />
    </Svg>
  );
}
