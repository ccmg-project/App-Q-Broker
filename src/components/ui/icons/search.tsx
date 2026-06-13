import Svg, { Circle, Line } from 'react-native-svg';

export function Search() {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Circle cx="11" cy="11" r="8" stroke="#a3a3a3" strokeWidth={2} />
      <Line
        x1="16.5"
        y1="16.5"
        x2="22"
        y2="22"
        stroke="#a3a3a3"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}
