import * as React from 'react';
import { Text, View } from '@/components/ui';

type StatsCardProps = {
  total: number;
  completed: number;
};

export function StatsCard({ total, completed }: StatsCardProps) {
  return (
    <View className="mx-4 mt-4 overflow-hidden rounded-2xl bg-[#dce9f5]">
      <View className="flex-row">
        {/* Tổng số đề */}
        <View className="flex-1 items-center py-4">
          <Text className="mb-1 text-sm text-[#4a6a8a]">Tổng số đề</Text>
          <Text className="text-3xl font-bold text-[#2E3C4B]">{total}</Text>
        </View>

        {/* Divider */}
        <View className="my-3 w-px bg-[#b0c8e0]" />

        {/* Đã hoàn thành */}
        <View className="flex-1 items-center py-4">
          <Text className="mb-1 text-sm text-[#4a6a8a]">Đã hoàn thành</Text>
          <Text className="text-3xl font-bold text-[#2E3C4B]">{completed}</Text>
        </View>
      </View>
    </View>
  );
}
