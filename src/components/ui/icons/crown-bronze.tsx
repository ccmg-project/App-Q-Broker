import type { SvgProps } from 'react-native-svg';
import * as React from 'react';
import Svg, { Circle, G, Path } from 'react-native-svg';

export function CrownBronze(props: SvgProps) {
  return (
    <Svg width={24} height={24} viewBox="0 0 36 36" {...props}>
      <G transform="scale(0.889, 0.667) translate(-1.5, 6)">
        <Path
          fill="#8B4513"
          d="M14.174 17.075L6.75 7.594l-3.722 9.481z"
        />
        <Path
          fill="#8B4513"
          d="M17.938 5.534l-6.563 12.389H24.5z"
        />
        <Path
          fill="#8B4513"
          d="M21.826 17.075l7.424-9.481l3.722 9.481z"
        />
        <Path
          fill="#CD7F32"
          d="M28.669 15.19L23.887 3.523l-5.88 11.668l-.007.003l-.007-.004l-5.88-11.668L7.331 15.19C4.197 10.833 1.28 8.042 1.28 8.042S3 20.75 3 33h30c0-12.25 1.72-24.958 1.72-24.958s-2.917 2.791-6.051 7.148z"
        />

        <Circle fill="#CD7F32" cx="1.447" cy="8.042" r="1.407" />
        <Circle fill="#8B4513" cx="6.75" cy="7.594" r="1.192" />
        <Circle fill="#CD7F32" cx="12.113" cy="3.523" r="1.784" />
        <Circle fill="#CD7F32" cx="34.553" cy="8.042" r="1.407" />
        <Circle fill="#8B4513" cx="29.25" cy="7.594" r="1.192" />
        <Circle fill="#CD7F32" cx="23.887" cy="3.523" r="1.784" />
        <Circle fill="#8B4513" cx="17.938" cy="5.534" r="1.784" />

        <Path
          d="M3 32 Q18 22 33 32"
          fill="none"
          stroke="#A0522D"
          strokeWidth={2}
          strokeLinecap="round"
        />
      </G>
    </Svg>
  );
}
