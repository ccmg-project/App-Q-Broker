import type { TxKeyPath } from '@/lib/i18n';

import * as React from 'react';
import { Pressable, Text, View } from '@/components/ui';
import { ArrowRight } from '@/components/ui/icons';

type ItemProps = {
  text: TxKeyPath;
  value?: string;
  onPress?: () => void;
  icon?: React.ReactNode;
  showArrow?: boolean; // 👈 Add this new optional prop
};

export function SettingsItem({
  text,
  value,
  icon,
  onPress,
  showArrow,
}: ItemProps) {
  const isPressable = onPress !== undefined;

  // 2. Only show the arrow if it's pressable AND showArrow hasn't been forced to false
  const displayArrow = isPressable && showArrow;
  return (
    <Pressable
      onPress={onPress}
      pointerEvents={isPressable ? 'auto' : 'none'}
      className="flex-1 flex-row items-center justify-between p-2"
    >
      {/* Left Side: Icon and Label Group */}
      <View className="flex-row items-center gap-3 space-x-4">
        {icon && (
          <View className="size-12 items-center justify-center rounded-full bg-[#c7d9e7] dark:bg-neutral-800">
            {icon}
          </View>
        )}

        <Text
          tx={text}
          className="text-base font-medium text-neutral-900 dark:text-neutral-100"
        />
      </View>

      {/* Right Side: Value and Interactive Arrow */}
      <View className="flex-row items-center">
        {value && (
          <Text className="mr-2 text-sm text-neutral-500 dark:text-neutral-400">
            {value}
          </Text>
        )}
        {displayArrow && ( // 👈 Use the new calculation here
          <View className="opacity-40">
            <ArrowRight width={18} height={18} />
          </View>
        )}
      </View>
    </Pressable>
  );
}
