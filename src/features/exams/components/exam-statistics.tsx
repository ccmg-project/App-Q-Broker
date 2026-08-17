import * as React from 'react';

import { Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';

type ExamStatisticsProps = {
  totalExams: number;
  completedExams: number;
};

/**
 * ExamStatistics - Mirror 100% UI/UX from mini-app
 * Hiển thị thống kê bài thi: tổng số và đã hoàn thành
 */
export function ExamStatistics({
  totalExams,
  completedExams,
}: ExamStatisticsProps) {
  return (
    <View
      className="mb-4 flex-row items-center justify-around rounded-2xl p-4"
      style={{ backgroundColor: colors.brand.accent }}
    >
      {/* Total Exams */}
      <View className="flex-1 items-center">
        <Text
          className="mb-1 text-sm font-medium"
          style={{ color: colors.text.secondary }}
        >
          Tổng số đề
        </Text>
        <Text
          className="text-3xl font-bold"
          style={{ color: colors.text.primary }}
        >
          {totalExams}
        </Text>
      </View>

      {/* Divider */}
      <View
        className="h-12"
        style={{ width: 1, backgroundColor: colors.gray[400] }}
      />

      {/* Completed Exams */}
      <View className="flex-1 items-center">
        <Text
          className="mb-1 text-sm font-medium"
          style={{ color: colors.text.secondary }}
        >
          Đã hoàn thành
        </Text>
        <Text
          className="text-3xl font-bold"
          style={{ color: colors.text.primary }}
        >
          {completedExams}
        </Text>
      </View>
    </View>
  );
}
