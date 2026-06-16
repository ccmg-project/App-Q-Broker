import Svg, { Path } from 'react-native-svg';

import { Text, View } from '@/components/ui';

const CIRCLE = 64;
const ACTIVE_CIRCLE = 76;

/**
 * Visual "drop here to hide" target shown while the AI button is being
 * dragged. Purely decorative (pointer events disabled) — the floating button
 * handles the hit testing.
 */
export function TrashDropZone({
  x,
  y,
  active,
}: {
  x: number;
  y: number;
  active: boolean;
}) {
  const size = active ? ACTIVE_CIRCLE : CIRCLE;

  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: x - 70,
        top: y - size / 2,
        width: 140,
        alignItems: 'center',
      }}
    >
      <View
        className={active ? 'bg-primary-600' : 'bg-neutral-800/80'}
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <XIcon />
      </View>
      <View className="mt-1.5 rounded-full bg-neutral-800/90 px-2.5 py-1">
        <Text className="text-[11px] font-medium text-white">Thả để ẩn</Text>
      </View>
    </View>
  );
}

function XIcon() {
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18 6 6 18M6 6l12 12"
        stroke="#ffffff"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
