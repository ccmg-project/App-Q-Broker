import type { ExamHistoryCardItem } from '../types';

import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';
import { isPassed } from '../types';

type HistoryItemCardProps = {
  item: ExamHistoryCardItem;
  onPress?: () => void;
};

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime()))
    return iso;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}

/** Một dòng trong danh sách lịch sử - nhấn để mở chi tiết. */
export function HistoryItemCard({ item, onPress }: HistoryItemCardProps) {
  const passed = isPassed(item);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="mb-3 flex-row items-center justify-between rounded-2xl bg-white p-4 dark:bg-neutral-800"
    >
      <View className="flex-1 pr-3">
        <Text className="text-base font-bold text-neutral-900 dark:text-white" numberOfLines={1}>
          {item.examName}
        </Text>
        <Text className="mt-1 text-xs text-neutral-400 dark:text-neutral-500">
          {formatDateTime(item.date)}
        </Text>
      </View>

      <View className="items-end">
        <Text
          className={
            passed
              ? 'text-lg font-bold text-success-600'
              : 'text-lg font-bold text-danger-600'
          }
        >
          {item.scorePercent}
          %
        </Text>
        <Text className="mt-1 text-xs text-neutral-400 dark:text-neutral-500">
          {item.correctCount}
          /
          {item.totalQuestions}
          {' '}
          câu
        </Text>
      </View>
    </Pressable>
  );
}
