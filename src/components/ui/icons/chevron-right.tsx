import type { SvgProps } from 'react-native-svg';
import * as React from 'react';
import Svg, { Polyline } from 'react-native-svg';

export function ChevronRight({ color = '#000', ...props }: SvgProps) {
  return (
    <Svg width={24} height={24} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={2} {...props}>
      <Polyline points="9 18 15 12 9 6" />
    </Svg>
  );
}
