import type { Question } from '../../types';

import * as React from 'react';
import { Pressable, Text, View } from '@/components/ui';
import { Eye, EyeSlash } from '@/components/ui/icons';
import { SpeakerButton } from '../shared/speaker-button';
import { ExplanationCard } from './explanation-card';
import { ReviewOptionRow } from './review-option-row';

type ReviewQuestionCardProps = {
  question: Question;
  userAnswer: string | undefined;
};

/**
 * Hiển thị câu hỏi + đáp án trong chế độ xem lại bài làm.
 * Highlight đúng/sai so với đáp án chuẩn.
 * Nút "Giải thích" bật/tắt panel giải thích chi tiết trượt xuống.
 */
export function ReviewQuestionCard({ question, userAnswer }: ReviewQuestionCardProps) {
  const [showExplanation, setShowExplanation] = React.useState(false);
  const hasExplanation = !!question.explanation;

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
        <SpeakerButton size="sm" />
      </View>

      {/* Question text */}
      <View className="mb-4 rounded-2xl bg-white p-4 dark:bg-neutral-800">
        <Text className="text-sm/6 text-neutral-800 dark:text-white">
          {question.text}
        </Text>
        <View className="mt-3 items-end gap-3">
          {/* Nút loa (outline) nằm trên nút giải thích */}
          <SpeakerButton />
          {hasExplanation && (
            <Pressable
              onPress={() => setShowExplanation(prev => !prev)}
              className="flex-row items-center gap-2 rounded-full bg-[#f5831f] px-4 py-2.5"
              hitSlop={8}
            >
              {showExplanation ? <EyeSlash color="#fff" /> : <Eye color="#fff" />}
              <Text className="text-sm font-semibold text-white">Giải thích</Text>
            </Pressable>
          )}
        </View>
      </View>

      {/* Explanation panel (trượt xuống) */}
      {showExplanation && question.explanation && (
        <ExplanationCard text={question.explanation} />
      )}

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
