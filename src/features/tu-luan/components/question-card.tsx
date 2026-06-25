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
      className="mx-4 mb-3 rounded-2xl bg-white px-4 pt-4 pb-5 shadow-sm dark:bg-neutral-800"
    >
      {/* Row: order badge + category badge */}
      <View className="mb-3 flex-row items-center justify-between">
        <View className="size-8 items-center justify-center rounded-lg bg-[#dce9f5]">
          <Text className="text-sm font-bold text-[#2E3C4B]">{item.order}</Text>
        </View>
        <CategoryBadge category={item.category} />
      </View>

      {/* Question text – full width */}
      <Text
        className="text-sm/5 font-medium text-neutral-800 dark:text-neutral-100"
        numberOfLines={3}
      >
        {item.text}
      </Text>
    </Pressable>
  );
}
