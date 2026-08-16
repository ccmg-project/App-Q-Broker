import type { HistoryFilter } from '../types';

import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';

type HistoryTabsProps = {
  active: HistoryFilter;
  onChange: (value: HistoryFilter) => void;
};

const TABS: { value: HistoryFilter; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'dat', label: 'Đạt' },
  { value: 'chua-dat', label: 'Chưa đạt' },
];

/** Thanh tab lọc trạng thái đậu / trượt. */
export function HistoryTabs({ active, onChange }: HistoryTabsProps) {
  return (
    <View className="flex-row border-b border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800">
      {TABS.map((tab) => {
        const isActive = tab.value === active;
        return (
          <Pressable
            key={tab.value}
            accessibilityRole="button"
            onPress={() => onChange(tab.value)}
            className="flex-1 items-center py-3"
          >
            <Text
              className={
                isActive
                  ? 'text-sm font-bold text-neutral-900 dark:text-white'
                  : 'text-sm font-medium text-neutral-400 dark:text-neutral-500'
              }
            >
              {tab.label}
            </Text>
            {isActive && (
              <View className="absolute bottom-0 h-0.5 w-12 rounded-full bg-blue-600" />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}
