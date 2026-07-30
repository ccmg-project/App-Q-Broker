import type { QuestionCategory } from '../types';
import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';

type CategoryTabsProps = {
  active: QuestionCategory;
  categories?: QuestionCategory[];
  onChange: (category: QuestionCategory) => void;
};

const TAB_LABELS: Record<QuestionCategory, string> = {
  'co-so': 'Kiến thức cơ sở',
  'chuyen-mon': 'Kiến thức chuyên môn',
};

const DEFAULT_CATEGORIES: QuestionCategory[] = ['co-so', 'chuyen-mon'];

export function CategoryTabs({
  active,
  categories = DEFAULT_CATEGORIES,
  onChange,
}: CategoryTabsProps) {
  return (
    <View className="flex-row border-b border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800">
      {categories.map((category) => {
        const isActive = category === active;
        return (
          <Pressable
            key={category}
            onPress={() => onChange(category)}
            className="flex-1 items-center py-3"
          >
            <Text
              className={`text-sm font-medium ${
                isActive
                  ? 'text-[#4a7eab]'
                  : 'text-neutral-400 dark:text-neutral-500'
              }`}
            >
              {TAB_LABELS[category]}
            </Text>
            {isActive && (
              <View className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-[#4a7eab]" />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}
