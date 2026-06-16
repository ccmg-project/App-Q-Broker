import type { SvgProps } from 'react-native-svg';
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

// Put the custom layout properties back into the definition so TypeScript is happy
type EssayProps = SvgProps & {
  filled?: boolean;
  backgroundColor?: string;
};

export function Essay({
  color = 'currentColor',
  filled = false,
  backgroundColor = '#ffffff',
  ...props
}: EssayProps) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
      {/* Paper body */}
      <Path
        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z"
        fill={filled ? color : 'none'} // Keeps original fill logic intact for tabs
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Fold corner */}
      <Path
        d="M14 2v6h6"
        stroke={filled ? backgroundColor : color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Text lines */}
      <Path
        d="M16 13H8M16 17H8M10 9H8"
        stroke={filled ? backgroundColor : color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
