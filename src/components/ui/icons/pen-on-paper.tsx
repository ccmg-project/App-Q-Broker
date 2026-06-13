import type { SvgProps } from 'react-native-svg';
import * as React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

type PenOnPaperProps = SvgProps & { filled?: boolean; backgroundColor?: string };

export function PenOnPaper({ color = '#000', filled = false, backgroundColor = '#ffffff', ...props }: PenOnPaperProps) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
      {/* Paper / document base */}
      <Rect
        x="2"
        y="3"
        width="14"
        height="18"
        rx="2"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Lines on paper — backgroundColor cutout when filled */}
      <Path
        d="M5 8h8M5 12h6M5 16h4"
        stroke={filled ? backgroundColor : color}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      {/* Pen body — diagonal across bottom-right */}
      <Path
        d="M15 17l4-4 2 2-4 4-2-2Z"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Pen tip */}
      <Path
        d="M15 17l-1 3 3-1"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
