import type { QuestionCategory } from '../types';
import * as React from 'react';

import { Text, View } from '@/components/ui';

type CategoryBadgeProps = {
  category: QuestionCategory;
};

const CONFIG: Record<QuestionCategory, { label: string; bg: string; text: string }> = {
  'co-so': {
    label: 'Cơ sở',
    bg: 'bg-[#dce9f5]',
    text: 'text-[#4a6a8a]',
  },
  'chuyen-mon': {
    label: 'Chuyên môn',
    bg: 'bg-[#f3e8fb]',
    text: 'text-[#8a4aab]',
  },
};

export function CategoryBadge({ category }: CategoryBadgeProps) {
  const { label, bg, text } = CONFIG[category];
  return (
    <View className={`rounded-full px-3 py-0.5 ${bg}`}>
      <Text className={`text-xs font-medium ${text}`}>{label}</Text>
    </View>
  );
}
