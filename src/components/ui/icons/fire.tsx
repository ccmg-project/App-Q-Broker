import type { SvgProps } from 'react-native-svg';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

type Props = {
  color?: string;
  width?: number;
  height?: number;
} & Omit<SvgProps, 'width' | 'height' | 'color'>;

export function Fire({ color = '#FF6B35', width = 24, height = 24, ...props }: Props) {
  return (
    <Svg width={width} height={height} fill="none" viewBox="0 0 24 24" {...props}>
      <Path
        d="M12 23C16.9706 23 21 18.9706 21 14C21 10.5 19 6.5 15.5 3C14.5 4.5 13 6 12 7C11.5 5.5 10.5 4 9 2.5C6 4.5 4 7.5 4 10C4 15.5 7.5 19.5 12 19.5C13.2 21.5 13.8 22.5 12 23Z"
        fill={color}
      />
    </Svg>
  );
}
