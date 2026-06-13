import type { Question } from '../../types';

import * as React from 'react';
import { Pressable, Text, View } from '@/components/ui';
import { ReviewOptionRow } from './review-option-row';

type ReviewQuestionCardProps = {
  question: Question;
  userAnswer: string | undefined;
};

/**
 * Hiển thị câu hỏi + đáp án trong chế độ xem lại bài làm.
 * Highlight đúng/sai so với đáp án chuẩn.
 */
export function ReviewQuestionCard({ question, userAnswer }: ReviewQuestionCardProps) {
  return (
    <>
      {/* Question label */}
      <View className="mb-3 flex-row items-center gap-2">
        <Text className="text-base font-bold text-neutral-900 dark:text-white">
          Câu hỏi
          {' '}
          {question.index}
          {' '}
          :
        </Text>
        <Pressable hitSlop={8}>
          <Text className="text-base text-neutral-400">🔊</Text>
        </Pressable>
      </View>

      {/* Question text */}
      <View className="mb-4 rounded-2xl bg-white px-4 py-4 dark:bg-neutral-800">
        <Text className="text-sm/6 text-neutral-800 dark:text-white">
          {question.text}
        </Text>
        <View className="mt-3 flex-row items-center justify-end gap-3">
          <Pressable hitSlop={8}>
            <Text className="text-base text-neutral-400">🔊</Text>
          </Pressable>
          <Pressable
            className="flex-row items-center gap-1 rounded-full bg-[#e8f4fd] px-3 py-1.5"
            hitSlop={8}
          >
            <Text className="text-xs text-blue-400">💡</Text>
            <Text className="text-xs font-medium text-blue-500">Giải thích</Text>
          </Pressable>
        </View>
      </View>

      {/* Options */}
      {question.options.map(opt => (
        <ReviewOptionRow
          key={opt.key}
          option={opt}
          userSelected={userAnswer === opt.key}
          isCorrect={opt.key === question.correctKey}
        />
      ))}
    </>
  );
}
