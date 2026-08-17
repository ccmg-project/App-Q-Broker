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
    <View className="flex-row border-b border-[#E5E7EB] bg-white">
      {tabs.map((tab) => {
        const isActive = tab === activeTab;
        return (
          <Pressable
            key={tab}
            onPress={() => onTabChange(tab)}
            className="flex-1 items-center py-3"
            hitSlop={8}
          >
            <Text
              className={`text-base ${isActive ? 'font-bold text-[#202244]' : 'text-[#94A3B8]'}`}
            >
              {examTabLabel(tab)}
            </Text>
            <View
              className="absolute bottom-0 h-0.75 w-full"
              style={isActive ? { backgroundColor: colors.brand.primary } : { backgroundColor: 'transparent' }}
            />
          </Pressable>
        );
      })}
    </View>
  );
}
