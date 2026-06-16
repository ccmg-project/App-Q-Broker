import type { HistoryStats } from '@/features/home/history-types';

import * as React from 'react';

import { Text, View } from '@/components/ui';

type HistoryStatsCardProps = {
  stats: HistoryStats;
};

export function HistoryStatsCard({ stats }: HistoryStatsCardProps) {
  return (
    <View className="mx-4 mt-4 flex-row overflow-hidden rounded-2xl bg-blue-600 py-5">
      <StatColumn value={String(stats.totalAttempts)} label="TỔNG BÀI" />
      <Divider />
      <StatColumn value={`${stats.averageScore}%`} label="ĐIỂM TB" />
      <Divider />
      <StatColumn value={`${stats.passRate}%`} label="TỈ LỆ ĐẠT" />
    </View>
  );
}

function StatColumn({ value, label }: { value: string; label: string }) {
  return (
    <View className="flex-1 items-center">
      <Text className="text-3xl font-bold text-white">{value}</Text>
      <Text className="mt-1 text-xs tracking-wide text-blue-100">{label}</Text>
    </View>
  );
}

function Divider() {
  return <View className="my-1 w-px bg-white/30" />;
}
