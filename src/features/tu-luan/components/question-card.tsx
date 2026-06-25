import type { TuLuanQuestion } from '../types';
import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';

import { CategoryBadge } from './category-badge';

type QuestionCardProps = {
  item: TuLuanQuestion;
  onPress: () => void;
};

export function QuestionCard({ item, onPress }: QuestionCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className="mx-4 mb-4 rounded-2xl bg-white p-5 shadow-sm dark:bg-neutral-800"
    >
      {/* Row: order badge + category badge */}
      <View className="mb-4 flex-row items-center justify-between">
        <View className="size-10 items-center justify-center rounded-xl bg-[#d7e0ea] dark:bg-neutral-600">
          <Text className="text-base font-bold text-neutral-800 dark:text-white">{item.order}</Text>
        </View>
        <CategoryBadge category={item.category} />
      </View>

      {/* Question text – full width */}
      <Text
        className="text-base/7 text-neutral-800 dark:text-neutral-100"
        numberOfLines={3}
      >
        {item.text}
      </Text>
    </Pressable>
  );
}
