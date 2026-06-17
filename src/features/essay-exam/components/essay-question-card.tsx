import type { EssayQuestion } from '@/features/essay-exam/types/essay-question.type';
import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';
import { Clock } from '@/components/ui/icons';
import {
  CATEGORY_LABELS,
  DIFFICULTY_BADGE_CLASSES,
  DIFFICULTY_LABELS,
} from '@/features/essay-exam/constants/essay-exam.constant';

type EssayQuestionCardProps = {
  question: EssayQuestion;
  order: number;
  onPress: (question: EssayQuestion) => void;
  submissionCount?: number;
};

export const EssayQuestionCard = React.memo(({
  question,
  order,
  onPress,
  submissionCount = 0,
}: EssayQuestionCardProps) => {
  const difficultyStyle = DIFFICULTY_BADGE_CLASSES[question.difficulty];

  return (
    <Pressable
      onPress={() => onPress(question)}
      className="mx-4 mb-3 rounded-2xl bg-white px-4 pt-4 pb-5 shadow-sm dark:bg-neutral-800"
      accessibilityRole="button"
      accessibilityLabel={question.title}
    >
      <View className="mb-3 flex-row items-center justify-between">
        <View className="size-8 items-center justify-center rounded-lg bg-[#dce9f5] dark:bg-neutral-700">
          <Text className="text-sm font-bold text-[#2E3C4B] dark:text-white">
            {String(order).padStart(2, '0')}
          </Text>
        </View>

        <View className="rounded-full bg-[#dce9f5] px-3 py-0.5 dark:bg-neutral-700">
          <Text className="text-xs font-medium text-[#4a6a8a] dark:text-neutral-200">
            {CATEGORY_LABELS[question.category]}
          </Text>
        </View>
      </View>

      <Text
        className="text-sm font-semibold text-neutral-900 dark:text-white"
        numberOfLines={2}
      >
        {question.title}
      </Text>

      <Text
        className="mt-1 text-xs/5 text-neutral-500 dark:text-neutral-400"
        numberOfLines={2}
      >
        {question.prompt}
      </Text>

      <View className="mt-3 flex-row flex-wrap items-center gap-2">
        <View className={`rounded-full px-2.5 py-1 ${difficultyStyle.container}`}>
          <Text className={`text-xs font-medium ${difficultyStyle.text}`}>
            {DIFFICULTY_LABELS[question.difficulty]}
          </Text>
        </View>

        <View className="flex-row items-center gap-1 rounded-full bg-neutral-100 px-2.5 py-1 dark:bg-neutral-700">
          <Clock color="#737373" width={13} height={13} />
          <Text className="text-xs text-neutral-500 dark:text-neutral-300">
            {question.estimatedMinutes}
            {' '}
            phút
          </Text>
        </View>

        {submissionCount > 0 && (
          <Text className="text-xs font-medium text-success-700 dark:text-success-200">
            Đã nộp
            {' '}
            {submissionCount}
            {' '}
            lần
          </Text>
        )}
      </View>
    </Pressable>
  );
});
