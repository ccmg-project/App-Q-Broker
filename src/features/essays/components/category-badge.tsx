import type { QuestionCategory } from '../types';
import * as React from 'react';

import { Text, View } from '@/components/ui';

type CategoryBadgeProps = {
  category: QuestionCategory;
};

const CONFIG: Record<QuestionCategory, { label: string; bg: string; text: string; border: string }> = {
  'co-so': {
    label: 'CƠ SỞ',
    bg: 'bg-[#eef5fd]',
    text: 'text-[#2563a8]',
    border: 'border-[#dceaf8]',
  },
  'chuyen-mon': {
    label: 'CHUYÊN MÔN',
    bg: 'bg-[#f8f2fd]',
    text: 'text-[#7d3aa3]',
    border: 'border-[#efe2f8]',
  },
};

export function CategoryBadge({ category }: CategoryBadgeProps) {
  const { label, bg, text, border } = CONFIG[category];
  return (
    <View className={`rounded-lg border px-3 py-1 ${bg} ${border}`}>
      <Text className={`text-[10px] font-semibold ${text}`}>{label}</Text>
    </View>
  );
}
