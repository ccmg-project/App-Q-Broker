import * as React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Pressable, Text, View } from '@/components/ui';

type QuestionNavBarProps = {
  currentIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  /** Extra action buttons rendered between Prev and Next */
  centerActions?: React.ReactNode;
};

/**
 * Bottom navigation bar dùng chung cho Làm bài và Chi tiết trắc nghiệm.
 */
export function QuestionNavBar({
  currentIndex,
  total,
  onPrev,
  onNext,
  centerActions,
}: QuestionNavBarProps) {
  const insets = useSafeAreaInsets();
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;

  return (
    <View
      className="absolute right-0 bottom-0 left-0 flex-row items-center justify-between border-t border-neutral-200 bg-white px-4 dark:border-neutral-700 dark:bg-neutral-800"
      style={{ paddingBottom: insets.bottom + 8, paddingTop: 10 }}
    >
      {/* Prev */}
      <Pressable
        onPress={onPrev}
        disabled={isFirst}
        className={`flex-row items-center rounded-2xl px-5 py-3 ${
          isFirst ? 'bg-neutral-100 dark:bg-neutral-700' : 'bg-[#dce9f5]'
        }`}
      >
        <Text className={`text-sm font-medium ${isFirst ? 'text-neutral-400' : 'text-[#2E3C4B]'}`}>
          {'< Trước'}
        </Text>
      </Pressable>

      {/* Center slot */}
      {centerActions && (
        <View className="flex-row items-center gap-2">{centerActions}</View>
      )}

      {/* Next */}
      <Pressable
        onPress={onNext}
        disabled={isLast}
        className={`flex-row items-center rounded-2xl px-5 py-3 ${
          isLast ? 'bg-neutral-100 dark:bg-neutral-700' : 'bg-[#dce9f5]'
        }`}
      >
        <Text className={`text-sm font-medium ${isLast ? 'text-neutral-400' : 'text-[#2E3C4B]'}`}>
          {'Tiếp >'}
        </Text>
      </Pressable>
    </View>
  );
}
