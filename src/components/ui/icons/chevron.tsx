import type { SvgProps } from 'react-native-svg';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

type Props = SvgProps & { up?: boolean };

export function Chevron({ color = '#9CA3AF', up = false, ...props }: Props) {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" {...props}>
      <Path
        d={up ? 'M18 15l-6-6-6 6' : 'M6 9l6 6 6-6'}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
