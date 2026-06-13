import type { SvgProps } from 'react-native-svg';
import * as React from 'react';
import Svg, { Line, Path } from 'react-native-svg';

export function PenLine({ color = '#000', ...props }: SvgProps) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
      <Line
        x1="4"
        y1="20"
        x2="20"
        y2="20"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M14 4l4 4L7 19l-4 1 1-4L14 4z"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
