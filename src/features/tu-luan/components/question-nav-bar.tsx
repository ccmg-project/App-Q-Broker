import * as React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Pressable, Text, View } from '@/components/ui';

type QuestionNavBarProps = {
  currentIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
};

/**
 * Bottom navigation bar dùng cho màn chi tiết câu hỏi tự luận.
 * Layout khớp thiết kế: Prev nền xám, Next nền xanh nhạt.
 */
export function QuestionNavBar({
  currentIndex,
  total,
  onPrev,
  onNext,
}: QuestionNavBarProps) {
  const insets = useSafeAreaInsets();
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;

  return (
    <View
      className="absolute inset-x-0 bottom-0 border-t border-neutral-200 bg-white px-5 dark:border-neutral-700 dark:bg-neutral-800"
      style={{ paddingBottom: insets.bottom + 12, paddingTop: 12 }}
    >
      <View className="flex-row items-center gap-3">
        {/* Prev */}
        <Pressable
          onPress={onPrev}
          disabled={isFirst}
          className={`flex-1 items-center rounded-2xl py-4 ${
            isFirst ? 'bg-neutral-100 dark:bg-neutral-700' : 'bg-[#dce9f5] dark:bg-[#2a4a6a]'
          }`}
        >
          <Text
            className={`text-base font-semibold ${
              isFirst ? 'text-neutral-400 dark:text-neutral-500' : 'text-[#2E3C4B] dark:text-white'
            }`}
          >
            ‹ Prev
          </Text>
        </Pressable>

        {/* Next */}
        <Pressable
          onPress={onNext}
          disabled={isLast}
          className={`flex-1 items-center rounded-2xl py-4 ${
            isLast ? 'bg-neutral-100 dark:bg-neutral-700' : 'bg-[#dce9f5] dark:bg-[#2a4a6a]'
          }`}
        >
          <Text
            className={`text-base font-semibold ${
              isLast ? 'text-neutral-400 dark:text-neutral-500' : 'text-[#2E3C4B] dark:text-white'
            }`}
          >
            Next ›
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
