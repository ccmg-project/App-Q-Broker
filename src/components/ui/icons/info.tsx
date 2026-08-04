import type { SvgProps } from 'react-native-svg';
import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

type Props = {
  color?: string;
  width?: number;
  height?: number;
} & Omit<SvgProps, 'width' | 'height' | 'color'>;

export function Info({ color = '#6B7280', width = 24, height = 24, ...props }: Props) {
  return (
    <Svg width={width} height={height} fill="none" viewBox="0 0 24 24" {...props}>
      <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2"/>
      <Path
        d="M12 16V12M12 8H12.01"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Svg>
  );
}
