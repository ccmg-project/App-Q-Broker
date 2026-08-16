import type { ExamTab } from '../types';

import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';

import { examTabLabel } from '../types';

type ExamTabBarProps = {
  activeTab: ExamTab;
  onTabChange: (tab: ExamTab) => void;
};

export function ExamTabBar({ activeTab, onTabChange }: ExamTabBarProps) {
  const tabs: ExamTab[] = ['co-so', 'chuyen-mon'];
  return (
    <View className="flex-row border-b border-neutral-200 bg-white px-4 dark:border-neutral-700 dark:bg-neutral-800">
      {tabs.map((tab) => {
        const isActive = tab === activeTab;
        return (
          <Pressable
            key={tab}
            onPress={() => onTabChange(tab)}
            className={`mr-6 py-3 ${isActive ? 'border-b-2' : ''}`}
            style={isActive ? { borderBottomColor: colors.brand.primary } : undefined}
            hitSlop={8}
          >
            <Text
              className={`text-base ${
                isActive
                  ? 'font-bold text-[#202244] dark:text-white'
                  : 'text-neutral-500 dark:text-neutral-400'
              }`}
            >
              {examTabLabel(tab)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
