import React from 'react';
import { Pressable, View, Text } from '@/components/ui';
import { Globe, CalendarTodo, Calendar, Calendar as CalendarLine } from '@/components/ui/icons';
import type { LeaderboardPeriod } from '../ranking-types';

type TabItem = {
  key: LeaderboardPeriod;
  label: string;
  activeIcon: React.ReactNode;
  inactiveIcon: React.ReactNode;
};

type LeaderboardTabProps = {
  period: LeaderboardPeriod;
  setPeriod: (period: LeaderboardPeriod) => void;
};

const tabs: TabItem[] = [
  {
    key: 'all_time',
    label: 'Tất cả',
    activeIcon: <Globe color="#1E40AF" width={16} height={16} />,
    inactiveIcon: <Globe color="#94A3B8" width={16} height={16} />,
  },
  {
    key: 'week',
    label: 'Tuần',
    activeIcon: <CalendarTodo color="#1E40AF" width={16} height={16} />,
    inactiveIcon: <CalendarTodo color="#94A3B8" width={16} height={16} />,
  },
  {
    key: 'month',
    label: 'Tháng',
    activeIcon: <Calendar color="#1E40AF" width={16} height={16} />,
    inactiveIcon: <Calendar color="#94A3B8" width={16} height={16} />,
  },
  {
    key: 'year',
    label: 'Năm',
    activeIcon: <CalendarLine color="#1E40AF" width={16} height={16} />,
    inactiveIcon: <CalendarLine color="#94A3B8" width={16} height={16} />,
  },
];

export const LeaderboardTab: React.FC<LeaderboardTabProps> = ({
  period,
  setPeriod,
}) => {
  return (
    <View className="flex-row bg-white px-3 py-2 border-b border-slate-100">
      {tabs.map((tab) => {
        const isActive = period === tab.key;
        return (
          <Pressable
            key={tab.key}
            onPress={() => setPeriod(tab.key)}
            className={`flex-1 flex-row items-center justify-center gap-1.5 rounded-lg py-2 ${isActive ? 'bg-blue-50' : ''}`}
          >
            {isActive ? tab.activeIcon : tab.inactiveIcon}
            <Text
              className={`text-sm font-medium ${isActive ? 'text-blue-800' : 'text-slate-500'}`}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};
