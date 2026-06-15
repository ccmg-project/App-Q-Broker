import { StyleSheet } from 'react-native';

import { colors, Pressable, View } from '@/components/ui';
import { AiGear as AiGearIcon } from '@/components/ui/icons';

/**
 * Small gear tab tucked against the right edge, vertically centered. Shown when
 * the floating AI button has been hidden; tapping it restores the button.
 */
export function RestoreTab({ onPress }: { onPress: () => void }) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <View className="flex-1 items-end justify-center" pointerEvents="box-none">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Hiện trợ lý AI"
          onPress={onPress}
          className="h-14 w-9 items-center justify-center rounded-l-2xl border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800"
          style={{
            shadowColor: '#000',
            shadowOffset: { width: -1, height: 1 },
            shadowOpacity: 0.15,
            shadowRadius: 4,
            elevation: 4,
          }}
        >
          <AiGearIcon width={22} height={22} color={colors.neutral[500]} />
        </Pressable>
      </View>
    </View>
  );
}
