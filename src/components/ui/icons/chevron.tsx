import type { SvgProps } from 'react-native-svg';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

type Props = SvgProps & { up?: boolean; left?: boolean; right?: boolean };

export function Chevron({ color = '#9CA3AF', up = false, left = false, right = false, ...props }: Props) {
  let d = 'M6 9l6 6 6-6'; // down (mặc định)
  if (up)
    d = 'M18 15l-6-6-6 6';
  else if (left)
    d = 'M15 18l-6-6 6-6';
  else if (right)
    d = 'M9 18l6-6-6-6';

  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" {...props}>
      <Path
        d={d}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
