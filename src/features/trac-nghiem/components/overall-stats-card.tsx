import * as React from 'react';

import { Text, View } from '@/components/ui';
import { useExamStatistics } from '../api';

/**
 * Thống kê tổng của người dùng (`GET /v1/exams/statistics`): số lượt đã thi,
 * điểm trung bình và tỷ lệ đạt trên toàn bộ lịch sử — không tách theo danh mục.
 *
 * Thống kê là thông tin phụ nên khi lỗi thì ẩn hẳn thay vì chặn màn hình.
 */
export function OverallStatsCard() {
  const { data, isPending, isError } = useExamStatistics();

  if (isError) {
    return null;
  }

  const items = [
    { label: 'Lượt đã thi', value: isPending ? '—' : String(data?.totalExams ?? 0) },
    { label: 'Điểm TB', value: isPending ? '—' : String(data?.averageScore ?? 0) },
    { label: 'Tỷ lệ đạt', value: isPending ? '—' : `${data?.passRate ?? 0}%` },
  ];

  return (
    <View className="mx-4 mt-4 overflow-hidden rounded-2xl bg-[#eef4fb] dark:bg-neutral-800">
      <View className="flex-row">
        {items.map((item, index) => (
          <React.Fragment key={item.label}>
            {index > 0 && <View className="my-3 w-px bg-[#c3d6ea] dark:bg-neutral-700" />}
            <View className="flex-1 items-center py-3.5">
              <Text className="mb-1 text-xs text-[#4a6a8a] dark:text-neutral-400">
                {item.label}
              </Text>
              <Text className="text-2xl font-bold text-[#2E3C4B] dark:text-white">
                {item.value}
              </Text>
            </View>
          </React.Fragment>
        ))}
      </View>
    </View>
  );
}
