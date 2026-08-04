import type { SvgProps } from 'react-native-svg';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

type Props = {
  color?: string;
  width?: number;
  height?: number;
} & Omit<SvgProps, 'width' | 'height' | 'color'>;

export function Star({ color = '#FBBF24', width = 24, height = 24, ...props }: Props) {
  return (
    <Svg width={width} height={height} fill="none" viewBox="0 0 24 24" {...props}>
      <Path
        d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
        fill={color}
      />
    </Svg>
  );
}
