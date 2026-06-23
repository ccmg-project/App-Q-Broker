import type { QuestionCategory } from '../types';
import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';

type CategoryTabsProps = {
  active: QuestionCategory;
  onChange: (category: QuestionCategory) => void;
};

const TABS: { key: QuestionCategory; label: string }[] = [
  { key: 'co-so', label: 'Kiến thức cơ sở' },
  { key: 'chuyen-mon', label: 'Kiến thức chuyên môn' },
];

export function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  return (
    <View className="flex-row border-b border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800">
      {TABS.map((tab) => {
        const isActive = tab.key === active;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange(tab.key)}
            className="flex-1 items-center py-4"
          >
            <Text
              className={`text-base font-semibold ${
                isActive
                  ? 'text-[#4a7eab]'
                  : 'text-neutral-400 dark:text-neutral-500'
              }`}
            >
              {tab.label}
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
