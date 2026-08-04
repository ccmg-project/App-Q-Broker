import type { SvgProps } from 'react-native-svg';
import * as React from 'react';
import Svg, { Polygon } from 'react-native-svg';

export function Flash({ color = '#000', ...props }: SvgProps) {
  return (
    <Svg width={24} height={24} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth={2} {...props}>
      <Polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </Svg>
  );
}
