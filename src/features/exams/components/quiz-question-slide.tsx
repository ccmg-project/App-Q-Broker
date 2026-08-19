import type { ExamQuestion } from '@/lib/exams';

import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';
import { Check, Speaker } from '@/components/ui/icons';

type OptionState = 'default' | 'selected' | 'correct' | 'wrong';

type QuizOptionRowProps = {
  optionKey: string;
  text: string;
  state: OptionState;
  onPress: () => void;
  disabled?: boolean;
  hasAudio: boolean;
  isAudioPlaying: boolean;
  onSpeakerPress: () => void;
};

const ACTIVE_COLOR = '#4a7eab';
const INACTIVE_COLOR = '#94a3b8';

function QuizOptionRow({
  optionKey,
  text,
  state,
  onPress,
  disabled,
  hasAudio,
  isAudioPlaying,
  onSpeakerPress,
}: QuizOptionRowProps) {
  const containerStyle = {
    default: 'border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800',
    selected: 'border-2 border-[#202244] bg-white dark:border-neutral-800',
    correct: 'border-2 border-green-500 bg-green-50 dark:border-green-950',
    wrong: 'border-2 border-red-400 bg-red-50 dark:border-red-950',
  }[state];

  const circleStyle = {
    default: 'bg-neutral-100 dark:bg-neutral-700',
    selected: 'bg-[#202244]',
    correct: 'bg-green-500',
    wrong: 'bg-red-400',
  }[state];

  const letterStyle = {
    default: 'text-[#202244] dark:text-white',
    selected: 'text-white',
    correct: 'text-white',
    wrong: 'text-white',
  }[state];

  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      className={`mb-3 flex-row items-center rounded-2xl p-4 ${containerStyle}`}
    >
      <View className={`mr-4 size-9 items-center justify-center rounded-full ${circleStyle}`}>
        {state === 'correct' || state === 'wrong'
          ? (
              <Check color="#fff" width={16} height={16} />
            )
          : (
              <Text className={`text-sm font-bold ${letterStyle}`}>{optionKey}</Text>
            )}
      </View>
      <Text className="flex-1 text-sm/5 font-medium text-[#202244] dark:text-white">
        {text}
      </Text>
      <Pressable
        className="ml-2 p-1"
        hitSlop={8}
        disabled={!hasAudio}
        onPress={hasAudio ? onSpeakerPress : undefined}
      >
        <Speaker
          color={isAudioPlaying ? ACTIVE_COLOR : (hasAudio ? ACTIVE_COLOR : INACTIVE_COLOR)}
          width={18}
          height={18}
        />
      </Pressable>
    </Pressable>
  );
}

export type QuizAudioState = {
  questionAudioUrl?: string;
  optionAudioUrls: Record<string, string>;
  playingKey: string | null;
  togglePlay: (key: string) => void;
};

type QuizQuestionSlideProps = {
  question: ExamQuestion;
  index: number;
  isActive: boolean;
  selectedAnswer?: string;
  onSelectAnswer: (questionId: string, key: string) => void;
  isFinished?: boolean;
  audio?: QuizAudioState;
};

/**
 * Slide hiển thị 1 câu hỏi + 4 đáp án. UX/UI mirror với `QuizQuestionSlide` mini-app.
 * - Nhãn A, B, C, D luôn cố định, chỉ nội dung đáp án được xáo trộn theo displayOrder.
 * - Khi `isFinished=true` thì khoá chọn đáp án và tô màu đúng/sai.
 * - `audio` (optional) gắn Speaker vào câu hỏi + từng đáp án để đọc audio tương ứng.
 */
export function QuizQuestionSlide({
  question,
  index,
  isActive,
  selectedAnswer,
  onSelectAnswer,
  isFinished,
  audio,
}: QuizQuestionSlideProps) {
  // displayOrder xác định thứ tự hiển thị nội dung đáp án (có thể bị xáo trộn)
  const displayOrder = question.displayOrder && question.displayOrder.length > 0
    ? question.displayOrder
    : ['A', 'B', 'C', 'D'];
  // Labels cố định A, B, C, D
  const labels = ['A', 'B', 'C', 'D'];

  const playingKey = audio?.playingKey ?? null;
  const togglePlay = audio?.togglePlay ?? (() => {});
  const questionAudioUrl = audio?.questionAudioUrl;
  const optionAudioUrls = audio?.optionAudioUrls ?? {};
  const mergedOptionAudioUrls: Record<string, string> = {
    ...(question.optionAudioUrls ?? {}),
    ...optionAudioUrls,
  };

  return (
    <View className="flex-1 px-4 pt-2 pb-6">
      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-xs font-semibold tracking-widest text-neutral-400 uppercase">
          {`Câu ${index + 1}`}
        </Text>
        {questionAudioUrl && (
          <Pressable
            hitSlop={8}
            onPress={() => togglePlay('question')}
            className="flex-row items-center gap-1"
          >
            <Speaker
              color={playingKey === 'question' ? ACTIVE_COLOR : ACTIVE_COLOR}
              width={18}
              height={18}
            />
            <Text className="text-xs font-semibold text-[#4a7eab]">
              Nghe câu hỏi
            </Text>
          </Pressable>
        )}
      </View>

      <View className="mb-4 rounded-2xl bg-white p-4 dark:bg-neutral-800">
        <Text className="text-base/6 font-medium text-[#202244] dark:text-white">
          {question.content}
        </Text>
      </View>

      {labels.map((label, idx) => {
        // Lấy actual key từ displayOrder để truy cập nội dung đáp án
        const actualKey = displayOrder[idx];
        const text = question.answers[actualKey as keyof typeof question.answers];
        if (!text)
          return null;

        let state: OptionState = 'default';
        if (isFinished) {
          if (actualKey === question.correctIndex)
            state = 'correct';
          else if (actualKey === selectedAnswer)
            state = 'wrong';
        }
        else if (actualKey === selectedAnswer) {
          state = 'selected';
        }
        const optionAudioUrl = mergedOptionAudioUrls[actualKey];
        return (
          <QuizOptionRow
            key={actualKey}
            optionKey={label}
            text={text}
            state={state}
            onPress={() => onSelectAnswer(question.id, actualKey)}
            disabled={!isActive || isFinished}
            hasAudio={Boolean(optionAudioUrl)}
            isAudioPlaying={playingKey === actualKey}
            onSpeakerPress={() => togglePlay(actualKey)}
          />
        );
      })}

      {isFinished && question.explanation && (
        <View className="mt-2 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 dark:border-blue-800 dark:bg-blue-950">
          <Text className="text-xs font-semibold text-blue-700 dark:text-blue-300">
            Giải thích
          </Text>
          <Text className="mt-1 text-sm/5 text-blue-800 dark:text-blue-200">
            {question.explanation}
          </Text>
        </View>
      )}
    </View>
  );
}
