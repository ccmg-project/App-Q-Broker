import type { LuyenTapQuestion } from '../types';

import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';
import { Speaker } from '@/components/ui/icons';

type OptionState = 'default' | 'correct' | 'wrong' | 'show-correct';

function getOptionState(
  optionKey: string,
  selectedKey: string | undefined,
  correctKey: string,
): OptionState {
  if (!selectedKey)
    return 'default';
  if (optionKey === correctKey && selectedKey !== correctKey)
    return 'show-correct';
  if (optionKey === selectedKey && selectedKey === correctKey)
    return 'correct';
  if (optionKey === selectedKey && selectedKey !== correctKey)
    return 'wrong';
  return 'default';
}

type LuyenTapAnswerOptionRowProps = {
  optionKey: string;
  text: string;
  state: OptionState;
  hasAudio: boolean;
  isAudioPlaying: boolean;
  onPress: () => void;
  onSpeakerPress: () => void;
};

function LuyenTapAnswerOptionRow({
  optionKey,
  text,
  state,
  hasAudio,
  isAudioPlaying,
  onPress,
  onSpeakerPress,
}: LuyenTapAnswerOptionRowProps) {
  const isAnswered = state !== 'default';

  const containerStyle = {
    'default': 'border border-transparent bg-white dark:bg-neutral-800',
    'correct': 'border-2 border-green-500 bg-white dark:bg-neutral-800',
    'wrong': 'border-2 border-red-400 bg-white dark:bg-neutral-800',
    'show-correct': 'border-2 border-green-500 bg-white dark:bg-neutral-800',
  }[state];

  const circleStyle = {
    'default': 'bg-[#dce9f5]',
    'correct': 'bg-green-500',
    'wrong': 'bg-red-400',
    'show-correct': 'bg-green-500',
  }[state];

  const labelStyle = {
    'default': 'text-[#2E3C4B] dark:text-white',
    'correct': 'text-white',
    'wrong': 'text-white',
    'show-correct': 'text-white',
  }[state];

  const textStyle = {
    'default': 'text-neutral-800 dark:text-white',
    'correct': 'text-green-600 dark:text-green-400',
    'wrong': 'text-red-500 dark:text-red-400',
    'show-correct': 'text-green-600 dark:text-green-400',
  }[state];

  const circleLabel = state === 'correct' || state === 'show-correct'
    ? '✓'
    : state === 'wrong'
      ? '✕'
      : optionKey;

  return (
    <Pressable
      onPress={isAnswered ? undefined : onPress}
      className={`mb-3 flex-row items-center rounded-2xl p-4 ${containerStyle}`}
    >
      <View className={`mr-4 size-9 items-center justify-center rounded-full ${circleStyle}`}>
        <Text className={`text-sm font-bold ${labelStyle}`}>{circleLabel}</Text>
      </View>
      <Text className={`flex-1 text-sm/5 font-medium ${textStyle}`}>{text}</Text>
      <Pressable
        className="ml-2 p-1"
        hitSlop={8}
        disabled={!hasAudio}
        onPress={hasAudio ? onSpeakerPress : undefined}
      >
        <Speaker
          color={isAudioPlaying ? '#4a7eab' : '#94a3b8'}
          width={18}
          height={18}
        />
      </Pressable>
    </Pressable>
  );
}

export type LuyenTapAudioState = {
  /** URL phát nội dung câu hỏi; undefined = không có audio. */
  questionAudioUrl?: string;
  /** Map key đáp án → URL phát audio của đáp án đó. */
  optionAudioUrls: Record<string, string>;
  /** key audio hiện đang phát (`'question'` hoặc `'A'`/`'B'`/...) . */
  playingKey: string | null;
  /** Toggle phát audio theo key; nếu đang phát key đó thì dừng. */
  togglePlay: (key: string) => void;
};

type LuyenTapQuestionCardProps = {
  question: LuyenTapQuestion;
  selectedKey: string | undefined;
  onSelect: (key: string) => void;
  audio?: LuyenTapAudioState;
};

export function LuyenTapQuestionCard({
  question,
  selectedKey,
  onSelect,
  audio,
}: LuyenTapQuestionCardProps) {
  const [showExplanation, setShowExplanation] = React.useState(false);

  const playingKey = audio?.playingKey ?? null;
  const questionAudioUrl = audio?.questionAudioUrl;
  const optionAudioUrls = audio?.optionAudioUrls ?? {};
  const togglePlay = audio?.togglePlay ?? (() => {});

  return (
    <>
      {/* Question label */}
      <View className="mb-3 flex-row items-center gap-2">
        <Text className="text-base font-bold text-neutral-900 dark:text-white">
          {`Câu hỏi ${question.index}:`}
        </Text>
        <Pressable
          hitSlop={8}
          disabled={!questionAudioUrl}
          onPress={questionAudioUrl ? () => togglePlay('question') : undefined}
        >
          <Speaker
            color={playingKey === 'question' ? '#4a7eab' : '#4a7eab'}
            width={18}
            height={18}
          />
        </Pressable>
      </View>

      {/* Question text card */}
      <View className="mb-4 rounded-2xl bg-white px-4 pt-4 pb-10 dark:bg-neutral-800">
        <Text className="text-sm/6 text-neutral-800 dark:text-white">
          {question.text}
        </Text>

        <View className="absolute right-3 bottom-3 flex-row items-center gap-3">
          <Pressable
            onPress={selectedKey ? () => setShowExplanation(v => !v) : undefined}
            className="flex-row items-center gap-1"
            hitSlop={8}
          >
            <Text className={`text-sm ${selectedKey ? 'text-neutral-400' : 'text-neutral-300'}`}>
              💡
            </Text>
            <Text
              className={`text-xs font-medium ${
                !selectedKey
                  ? 'text-neutral-300'
                  : showExplanation
                    ? 'text-[#4a7eab]'
                    : 'text-neutral-400'
              }`}
            >
              Giải thích
            </Text>
          </Pressable>
          <Pressable
            hitSlop={8}
            disabled={!questionAudioUrl}
            onPress={questionAudioUrl ? () => togglePlay('question') : undefined}
          >
            <Speaker
              color={playingKey === 'question' ? '#4a7eab' : '#94a3b8'}
              width={18}
              height={18}
            />
          </Pressable>
        </View>
      </View>

      {/* Explanation */}
      {showExplanation && question.explanation && (
        <View className="mb-4 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 dark:border-blue-800 dark:bg-blue-950">
          <Text className="text-xs font-semibold text-blue-700 dark:text-blue-300">
            Giải thích
          </Text>
          <Text className="mt-1 text-sm/5 text-blue-800 dark:text-blue-200">
            {question.explanation}
          </Text>
        </View>
      )}

      {/* Answer options */}
      {question.options.map((opt) => {
        const optAudioUrl = optionAudioUrls[opt.key];
        return (
          <LuyenTapAnswerOptionRow
            key={opt.key}
            optionKey={opt.key}
            text={opt.text}
            state={getOptionState(opt.key, selectedKey, question.correctKey)}
            hasAudio={Boolean(optAudioUrl)}
            isAudioPlaying={playingKey === opt.key}
            onPress={() => onSelect(opt.key)}
            onSpeakerPress={() => togglePlay(opt.key)}
          />
        );
      })}
    </>
  );
}
