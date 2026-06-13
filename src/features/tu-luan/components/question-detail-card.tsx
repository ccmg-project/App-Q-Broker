import type { TuLuanQuestion } from '../types';
import * as React from 'react';
import { View } from 'react-native';

import { Text } from '@/components/ui';

import { CategoryBadge } from './category-badge';

type QuestionDetailCardProps = {
  question: TuLuanQuestion;
};

export function QuestionDetailCard({ question }: QuestionDetailCardProps) {
  return (
    <View className="overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-neutral-800">
      {/* Accent bar top */}
      <View className="h-1 w-full bg-[#4a7eab]" />

      <View className="px-5 pt-4 pb-6">
        {/* Badge + question number row */}
        <View className="mb-4 flex-row items-center justify-between">
          <CategoryBadge category={question.category} />
          <Text className="text-xs font-medium text-neutral-400 dark:text-neutral-500">
            Câu hỏi tự luận
          </Text>
        </View>

        {/* Question text */}
        <Text
          className="text-[15px]/7 font-medium text-neutral-800 dark:text-neutral-100"
          selectable
        >
          {question.text}
        </Text>
      </View>
    </View>
  );
}
