import type { HistoryQuestion } from '../types';

import * as React from 'react';

import { Text, View } from '@/components/ui';

type HistoryQuestionCardProps = {
  question: HistoryQuestion;
  index: number;
};

/** Hiển thị 1 câu hỏi + 4 đáp án + giải thích trong màn chi tiết. */
export function HistoryQuestionCard({ question, index }: HistoryQuestionCardProps) {
  return (
    <View className="mb-3 rounded-2xl bg-white p-4 dark:bg-neutral-800">
      <Text className="text-xs font-semibold tracking-widest text-neutral-400 uppercase">
        Câu
        {' '}
        {index + 1}
      </Text>
      <Text className="mt-1 text-sm/6 font-medium text-neutral-900 dark:text-white">
        {question.content}
      </Text>

      <View className="mt-3 gap-2">
        {question.options.map((opt) => {
          const isChosenCorrect = opt.isChosen && opt.isCorrect;
          const isChosenWrong = opt.isChosen && !opt.isCorrect;
          const isJustCorrect = !opt.isChosen && opt.isCorrect;
          return (
            <View
              key={opt.key}
              className={
                isChosenCorrect
                  ? 'flex-row rounded-xl border border-success-500 bg-green-50 px-3 py-2 dark:bg-green-950'
                  : isChosenWrong
                    ? 'flex-row rounded-xl border border-danger-500 bg-red-50 px-3 py-2 dark:bg-red-950'
                    : isJustCorrect
                      ? 'flex-row rounded-xl border border-success-300 bg-green-50/60 px-3 py-2'
                      : 'flex-row rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 dark:border-neutral-700 dark:bg-neutral-900'
              }
            >
              <Text
                className={
                  isChosenCorrect
                    ? 'mr-2 text-sm font-bold text-success-600'
                    : isChosenWrong
                      ? 'mr-2 text-sm font-bold text-danger-500'
                      : isJustCorrect
                        ? 'mr-2 text-sm font-bold text-success-600'
                        : 'mr-2 text-sm font-bold text-neutral-500'
                }
              >
                {opt.key}
                .
              </Text>
              <Text className="flex-1 text-sm text-neutral-800 dark:text-white">
                {opt.text}
              </Text>
              {isChosenCorrect && (
                <Text className="ml-2 text-xs font-bold text-success-600">
                  ✓ Bạn chọn
                </Text>
              )}
              {isChosenWrong && (
                <Text className="ml-2 text-xs font-bold text-danger-500">
                  ✗ Bạn chọn
                </Text>
              )}
              {isJustCorrect && (
                <Text className="ml-2 text-xs font-bold text-success-600">
                  Đáp án đúng
                </Text>
              )}
            </View>
          );
        })}
      </View>

      {question.explanation
        ? (
            <View className="mt-3 rounded-xl bg-blue-50 px-3 py-2 dark:bg-blue-950">
              <Text className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                Giải thích
              </Text>
              <Text className="mt-1 text-sm/6 text-blue-900 dark:text-blue-100">
                {question.explanation}
              </Text>
            </View>
          )
        : null}
    </View>
  );
}
