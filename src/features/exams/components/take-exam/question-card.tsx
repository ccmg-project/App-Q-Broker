import type { Question } from '../../types';

import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';
import { Speaker } from '@/components/ui/icons';
import { AnswerOptionRow } from './answer-option-row';

type QuestionCardProps = {
  question: Question;
  selectedKey: string | undefined;
  onSelect: (key: string) => void;
};

/**
 * Hiển thị một câu hỏi cùng với các đáp án trong màn hình Làm bài.
 */
export function QuestionCard({ question, selectedKey, onSelect }: QuestionCardProps) {
  return (
    <>
      {/* Question label */}
      <View className="mb-3 flex-row items-center gap-2">
        <Text className="text-base font-bold text-neutral-900 dark:text-white">
          Câu hỏi
          {' '}
          {question.index}
          :
        </Text>
        <Pressable hitSlop={8}>
          <Text className="text-base text-neutral-400">
            <Speaker />
          </Text>
        </Pressable>
      </View>

      {/* Question text */}
      <View className="relative mb-4 rounded-2xl bg-white px-4 py-4 dark:bg-neutral-800">
        <Text className="text-sm/6 text-neutral-800 dark:text-white">
          {question.text}
        </Text>
        <Pressable className="absolute right-3 bottom-3" hitSlop={8}>
          <Speaker />
        </Pressable>
      </View>

      {/* Options */}
      {question.options.map(opt => (
        <AnswerOptionRow
          key={opt.key}
          option={opt}
          selected={selectedKey === opt.key}
          onPress={() => onSelect(opt.key)}
        />
      ))}
    </>
  );
}
