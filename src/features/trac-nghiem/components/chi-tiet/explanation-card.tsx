import * as React from 'react';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';

import { Text, View } from '@/components/ui';

type ExplanationCardProps = {
  text: string;
};

/**
 * Panel "Giải thích chi tiết" trượt xuống khi người dùng bật giải thích
 * ở chế độ xem lại bài làm.
 */
export function ExplanationCard({ text }: ExplanationCardProps) {
  return (
    <Animated.View
      entering={FadeInDown.duration(220)}
      exiting={FadeOutUp.duration(160)}
    >
      <View className="mb-4 rounded-2xl border border-[#ffe2c2] bg-[#fff7ec] p-4 dark:border-[#5a4326] dark:bg-[#2b2417]">
        <Text className="mb-2 text-xs font-semibold tracking-wide text-neutral-500 uppercase dark:text-neutral-300">
          Giải thích chi tiết:
        </Text>
        <Text className="text-sm/6 text-neutral-700 italic dark:text-neutral-200">
          {text}
        </Text>
      </View>
    </Animated.View>
  );
}
