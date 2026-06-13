import type { Exam } from '../types';
import * as React from 'react';
import { Pressable, Text, View } from '@/components/ui';

type ExamCardProps = {
  item: Exam;
  onPress: () => void;
};

const categoryLabel: Record<Exam['category'], string> = {
  'co-so': 'Cơ sở',
  'chuyen-mon': 'Chuyên môn',
};

export function ExamCard({ item, onPress }: ExamCardProps) {
  const isDone = item.status === 'da-lam';

  return (
    <Pressable
      onPress={onPress}
      className="mx-4 mb-3 overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-neutral-800"
    >
      {/* Category badge – top right corner */}
      <View className="absolute top-0 right-0 rounded-tr-2xl rounded-bl-xl bg-[#dce9f5] px-3 py-1">
        <Text className="text-[10px] font-medium text-[#4a6a8a]">
          {categoryLabel[item.category]}
        </Text>
      </View>

      <View className="flex-row items-center px-4 pt-6 pb-4">
        {/* Order badge */}
        <View className="mr-4 size-11 items-center justify-center rounded-xl bg-[#dce9f5]">
          <Text className="text-base font-bold text-[#2E3C4B]">
            {String(item.order).padStart(2, '0')}
          </Text>
        </View>

        {/* Title + meta */}
        <View className="flex-1">
          <Text className="mb-0.5 text-sm font-semibold text-neutral-900 dark:text-white">
            {item.title}
          </Text>
          <Text className="text-xs text-neutral-500 dark:text-neutral-400">
            {item.questionCount}
            {' '}
            câu •
            {item.durationMinutes}
            {' '}
            phút
          </Text>
        </View>

        {/* Status button */}
        <View
          className={`rounded-full px-4 py-1.5 ${
            isDone ? 'bg-[#c8d8e8]' : 'bg-[#2E3C4B]'
          }`}
        >
          <Text
            className={`text-xs font-semibold ${
              isDone ? 'text-[#4a6a8a]' : 'text-white'
            }`}
          >
            {isDone ? 'Đã làm' : 'Chưa làm'}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
