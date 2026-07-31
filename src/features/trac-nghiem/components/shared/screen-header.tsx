import * as React from 'react';
import { useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Pressable, Text, View } from '@/components/ui';
import { ArrowLeft } from '@/components/ui/icons';

type ScreenHeaderProps = {
  title: string;
  onBack: () => void;
  onClose?: () => void;
};

/**
 * Header dùng chung cho tất cả các screen trong feature trac-nghiem.
 * Tự động tính paddingTop từ safe area insets để khớp chiều cao native header.
 */
export function ScreenHeader({ title, onBack, onClose }: ScreenHeaderProps) {
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === 'dark';
  const iconColor = isDark ? '#ffffff' : '#111827';

  return (
    <View
      className="flex-row items-center border-b border-neutral-200 bg-white px-2 dark:border-neutral-700 dark:bg-neutral-800"
      style={{ paddingTop: insets.top, paddingBottom: 12 }}
    >
      <Pressable onPress={onBack} className="p-2" hitSlop={8}>
        <ArrowLeft color={iconColor} width={24} height={24} />
      </Pressable>

      <Text className="flex-1 text-center text-base font-semibold text-neutral-900 dark:text-white">
        {title}
      </Text>

      <View className="flex-row items-center gap-1.5 pr-1">
        <Pressable className="rounded-xl border border-neutral-300 px-2.5 py-1 dark:border-neutral-600" hitSlop={8}>
          <Text className="text-sm text-neutral-600 dark:text-neutral-300">•••</Text>
        </Pressable>
        <Pressable onPress={onClose ?? onBack} className="rounded-xl border border-neutral-300 px-3 py-1 dark:border-neutral-600" hitSlop={8}>
          <Text className="text-sm font-medium text-neutral-600 dark:text-neutral-300">✕</Text>
        </Pressable>
      </View>
    </View>
  );
}
