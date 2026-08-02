import type { QuestionCategory } from '../types';
import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';

type CategoryTabsProps = {
  active: QuestionCategory;
  onChange: (category: QuestionCategory) => void;
  /** Danh sách category hiển thị theo thứ tự - cho phép truyền từ ngoài để dễ cấu hình/i18n sau này. */
  categories?: readonly QuestionCategory[];
};

const DEFAULT_TABS: { key: QuestionCategory; label: string }[] = [
  { key: 'co-so', label: 'Kiến thức cơ sở' },
  { key: 'chuyen-mon', label: 'Kiến thức chuyên môn' },
];

export function CategoryTabs({ active, onChange, categories }: CategoryTabsProps) {
  // Nếu caller truyền categories thì ưu tiên dùng, nếu không thì fallback default labels.
  const tabs = React.useMemo(() => {
    if (!categories || categories.length === 0)
      return DEFAULT_TABS;
    return categories.map((key) => {
      const found = DEFAULT_TABS.find(tab => tab.key === key);
      return found ?? { key, label: key };
    });
  }, [categories]);

  return (
    <View className="flex-row border-b border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800">
      {tabs.map((tab) => {
        const isActive = tab.key === active;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange(tab.key)}
            className="flex-1 items-center py-3"
          >
            <Text
              className={`text-sm font-medium ${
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
