import * as React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Pressable, Text, View } from '@/components/ui';

type ResultActionsProps = {
  onRetry: () => void;
  onReview: () => void;
  onShareZalo: () => void;
};

export function ResultActions({ onRetry, onReview, onShareZalo }: ResultActionsProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="absolute right-0 bottom-0 left-0 border-t border-neutral-200 bg-white px-4 dark:border-neutral-700 dark:bg-neutral-800"
      style={{ paddingBottom: insets.bottom + 8, paddingTop: 12 }}
    >
      <Pressable
        onPress={onShareZalo}
        className="mb-3 items-center justify-center rounded-2xl bg-[#1a3470] py-4"
      >
        <Text className="text-base font-semibold text-white">Khoe thành tích trên Zalo 🎉</Text>
      </Pressable>

      <View className="flex-row gap-3">
        <Pressable
          onPress={onRetry}
          className="flex-1 items-center justify-center rounded-2xl border border-neutral-300 bg-white py-3.5 dark:border-neutral-600 dark:bg-neutral-700"
        >
          <Text className="text-sm font-semibold text-neutral-800 dark:text-white">Làm lại</Text>
        </Pressable>

        <Pressable
          onPress={onReview}
          className="flex-1 items-center justify-center rounded-2xl bg-[#c8d8ea] py-3.5"
        >
          <Text className="text-sm font-semibold text-[#2E3C4B]">Xem lại bài làm</Text>
        </Pressable>
      </View>
    </View>
  );
}
