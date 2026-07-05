import type { BottomSheetBackdropProps, BottomSheetModal } from '@gorhom/bottom-sheet';
import type { LuyenTapQuestion } from '../types';

import { BottomSheetScrollView, BottomSheetModal as BSModal, useBottomSheet } from '@gorhom/bottom-sheet';
import * as React from 'react';
import { Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useUniwind } from 'uniwind';

import { Text } from '@/components/ui';
import colors from '@/components/ui/colors';
import { Bookmark } from '@/components/ui/icons';

export type OverviewModalRef = BottomSheetModal;

type QuestionStatus = 'not-seen' | 'seen-unanswered' | 'answered';

type StatusArgs = {
  qIndex: number;
  questionId: string;
  answers: Record<string, string>;
  viewedIndices: Set<number>;
};

function getQuestionStatus({ qIndex, questionId, answers, viewedIndices }: StatusArgs): QuestionStatus {
  if (answers[questionId] !== undefined)
    return 'answered';
  if (viewedIndices.has(qIndex))
    return 'seen-unanswered';
  return 'not-seen';
}

type OptionCircleProps = {
  optionKey: 'A' | 'B' | 'C' | 'D';
  questionId: string;
  correctKey: 'A' | 'B' | 'C' | 'D';
  answers: Record<string, string>;
};

function OptionCircle({ optionKey, questionId, correctKey, answers }: OptionCircleProps) {
  const selectedKey = answers[questionId];

  let circleStyle = 'bg-[#dce9f5]';
  let textStyle = 'text-[#2E3C4B]';

  if (selectedKey) {
    if (optionKey === selectedKey && selectedKey === correctKey) {
      circleStyle = 'bg-green-500';
      textStyle = 'text-white';
    }
    else if (optionKey === selectedKey && selectedKey !== correctKey) {
      circleStyle = 'bg-red-400';
      textStyle = 'text-white';
    }
    else if (optionKey === correctKey) {
      circleStyle = 'bg-green-500';
      textStyle = 'text-white';
    }
  }

  return (
    <View className={`size-8 items-center justify-center rounded-full ${circleStyle}`}>
      <Text className={`text-xs font-bold ${textStyle}`}>{optionKey}</Text>
    </View>
  );
}

type LuyenTapOverviewModalProps = {
  questions: LuyenTapQuestion[];
  answers: Record<string, string>;
  viewedIndices: Set<number>;
  bookmarks: Set<string>;
  onNavigateTo: (index: number) => void;
};

export function LuyenTapOverviewModalWithRef({ ref, questions, answers, viewedIndices, bookmarks, onNavigateTo }: LuyenTapOverviewModalProps & { ref?: React.RefObject<OverviewModalRef | null> }) {
  const { theme } = useUniwind();

  const backgroundStyle = React.useMemo(
    () => ({
      backgroundColor: theme === 'dark' ? colors.neutral[900] : colors.white,
    }),
    [theme],
  );

  const renderHandleComponent = React.useCallback(
    () => (
      <View className="my-2 h-1 w-12 self-center rounded-lg bg-gray-400 dark:bg-gray-700" />
    ),
    [],
  );

  return (
    <BSModal
      ref={ref}
      index={0}
      snapPoints={['80%']}
      backdropComponent={renderBackdrop}
      backgroundStyle={backgroundStyle}
      enableDynamicSizing={false}
      handleComponent={renderHandleComponent}
    >
      <BottomSheetScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32 }}
      >
        {/* Title */}
        <Text className="mt-2 mb-4 text-xl font-bold text-neutral-900 dark:text-white">
          Tổng quan bài làm
        </Text>

        {/* Legend */}
        <View className="mb-4 flex-row flex-wrap items-center gap-2">
          <View className="flex-row items-center gap-1 rounded-full border border-neutral-300 px-3 py-1">
            <View className="size-3 rounded-full border border-neutral-400" />
            <Text className="text-xs text-neutral-600 dark:text-neutral-400">Chưa xem</Text>
          </View>
          <View className="flex-row items-center gap-1 rounded-full border border-green-400 bg-green-50 px-3 py-1 dark:bg-green-950">
            <View className="size-3 rounded-full bg-green-500" />
            <Text className="text-xs text-green-700 dark:text-green-400">Đã trả lời</Text>
          </View>
          <View className="flex-row items-center gap-1 rounded-full border border-red-300 bg-red-50 px-3 py-1 dark:bg-red-950">
            <View className="size-3 rounded-full bg-red-400" />
            <Text className="text-xs text-red-600 dark:text-red-400">Đã xem & chưa trả lời</Text>
          </View>
        </View>

        {/* Question rows */}
        {questions.map((q, index) => {
          const status = getQuestionStatus({ qIndex: index, questionId: q.id, answers, viewedIndices });
          const isBookmarked = bookmarks.has(q.id);

          const rowBg = {
            'not-seen': 'bg-white dark:bg-neutral-800',
            'seen-unanswered': 'bg-red-50 dark:bg-red-950',
            'answered': 'bg-green-50 dark:bg-green-950',
          }[status];

          const rowBorder = {
            'not-seen': 'border-neutral-200 dark:border-neutral-700',
            'seen-unanswered': 'border-red-200 dark:border-red-800',
            'answered': 'border-green-200 dark:border-green-800',
          }[status];

          return (
            <Pressable
              key={q.id}
              onPress={() => onNavigateTo(index)}
              className={`mb-2 flex-row items-center rounded-2xl border px-3 py-3 ${rowBg} ${rowBorder}`}
            >
              <Bookmark
                color={isBookmarked ? '#4a7eab' : '#d1d5db'}
                width={18}
                height={18}
              />
              <Text className="ml-2 w-14 text-sm font-semibold text-neutral-800 dark:text-white">
                {`Câu ${index + 1}`}
              </Text>
              <View className="flex-1 flex-row items-center justify-around">
                {(['A', 'B', 'C', 'D'] as const).map(key => (
                  <OptionCircle
                    key={key}
                    optionKey={key}
                    questionId={q.id}
                    correctKey={q.correctKey}
                    answers={answers}
                  />
                ))}
              </View>
            </Pressable>
          );
        })}

        {/* Quay lại làm bài */}
        <BackToExamButton />
      </BottomSheetScrollView>
    </BSModal>
  );
}

function BackToExamButton() {
  const { close } = useBottomSheet();
  return (
    <Pressable
      onPress={() => close()}
      className="mt-4 w-full items-center rounded-full bg-[#c8d8e4] py-4 dark:bg-neutral-700"
    >
      <Text className="text-sm font-bold tracking-widest text-[#26313D] uppercase dark:text-white">
        Quay lại làm bài
      </Text>
    </Pressable>
  );
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function CustomBackdrop({ style }: BottomSheetBackdropProps) {
  const { close } = useBottomSheet();
  return (
    <AnimatedPressable
      onPress={() => close()}
      entering={FadeIn.duration(50)}
      exiting={FadeOut.duration(20)}
      style={[style, { backgroundColor: 'rgba(0, 0, 0, 0.4)' }]}
    />
  );
}

function renderBackdrop(props: BottomSheetBackdropProps) {
  return <CustomBackdrop {...props} />;
}
