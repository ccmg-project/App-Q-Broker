import * as React from 'react';
import { useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Pressable, Text, View } from '@/components/ui';
import { ArrowLeft } from '@/components/ui/icons';

type ExamHeaderBarProps = {
  title: string;
  timerDisplay: string;
  answeredCount: number;
  totalCount: number;
  onBack: () => void;
  onSubmit: () => void;
};

/**
 * Header của màn hình Làm bài kiểm tra:
 * Gồm title row + timer / progress / nút Nộp bài row.
 */
export function ExamHeaderBar({
  title,
  timerDisplay,
  answeredCount,
  totalCount,
  onBack,
  onSubmit,
}: ExamHeaderBarProps) {
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === 'dark';
  const iconColor = isDark ? '#ffffff' : '#111827';

  return (
    <View
      className="border-b border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800"
      style={{ paddingTop: insets.top }}
    >
      {/* Title row */}
      <View className="flex-row items-center px-2 pb-3">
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
          <Pressable onPress={onBack} className="rounded-xl border border-neutral-300 px-3 py-1 dark:border-neutral-600" hitSlop={8}>
            <Text className="text-sm font-medium text-neutral-600 dark:text-neutral-300">✕</Text>
          </Pressable>
        </View>
      </View>

      {/* Timer + progress + submit */}
      <View className="flex-row items-center gap-3 px-4 pb-3">
        <View className="flex-row items-center gap-1">
          <Text className="text-base">⏱</Text>
          <Text className="text-base font-bold text-neutral-900 dark:text-white">
            {timerDisplay}
          </Text>
        </View>

        <View className="h-5 w-px bg-neutral-300 dark:bg-neutral-600" />

        <Text className="text-sm text-neutral-500 dark:text-neutral-400">
          {answeredCount}
          {' '}
          /
          {totalCount}
          {' '}
          câu
        </Text>

        <View className="flex-1" />

        <Pressable onPress={onSubmit} className="rounded-xl bg-[#2E3C4B] px-5 py-2">
          <Text className="text-sm font-semibold text-white">Nộp bài</Text>
        </Pressable>
      </View>
    </View>
  );
}
