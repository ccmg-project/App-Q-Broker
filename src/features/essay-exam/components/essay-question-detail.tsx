/* eslint-disable antfu/top-level-function */
import type { EssayQuestion } from '@/features/essay-exam/types/essay-question.type';
import * as React from 'react';
import { Modal as NativeModal } from 'react-native';

import { Button, Pressable, ScrollView, Text, View } from '@/components/ui';
import { Book, Clock, Essay, XCircle } from '@/components/ui/icons';
import { EssayEditor } from '@/features/essay-exam/components/essay-editor';
import { EssayFeedbackPanel } from '@/features/essay-exam/components/essay-feedback-panel';
import { EssaySubmissionHistory } from '@/features/essay-exam/components/essay-submission-history';
import {
  CATEGORY_LABELS,
  DIFFICULTY_BADGE_CLASSES,
  DIFFICULTY_LABELS,
  ESSAY_EXAM_COPY,
} from '@/features/essay-exam/constants/essay-exam.constant';
import { useEssayAttempt } from '@/features/essay-exam/hooks/use-essay-attempt';

type EssayQuestionDetailProps = {
  question: EssayQuestion | null;
  visible: boolean;
  onClose: () => void;
};

type DetailSectionProps = {
  title: string;
  iconName: 'book' | 'essay';
  children: React.ReactNode;
};

type InfoPillProps = {
  label: string;
  value: string;
  className?: string;
  textClassName?: string;
};

type DifficultyStyle = {
  container: string;
  text: string;
};

type EssayAttempt = ReturnType<typeof useEssayAttempt>;

const DetailSection = ({
  title,
  iconName,
  children,
}: DetailSectionProps) => {
  const SectionIcon = iconName === 'book'
    ? Book
    : Essay;

  return (
    <View className="mt-5">
      <View className="mb-3 flex-row items-center gap-2">
        <SectionIcon color="#2E3C4B" width={18} height={18} />
        <Text className="text-sm font-semibold text-neutral-900 dark:text-white">
          {title}
        </Text>
      </View>
      {children}
    </View>
  );
};

const InfoPill = ({
  label,
  value,
  className = 'bg-neutral-100 dark:bg-neutral-800',
  textClassName = 'text-neutral-700 dark:text-neutral-200',
}: InfoPillProps) => {
  return (
    <View className={`rounded-2xl px-3 py-2 ${className}`}>
      <Text className="text-[11px] font-medium text-neutral-400 uppercase dark:text-neutral-500">
        {label}
      </Text>
      <Text className={`mt-1 text-sm font-semibold ${textClassName}`}>
        {value}
      </Text>
    </View>
  );
};

function QuestionHeader({
  question,
  onClose,
}: {
  question: EssayQuestion;
  onClose: () => void;
}) {
  return (
    <View className="flex-row items-start gap-3">
      <View className="size-11 items-center justify-center rounded-2xl bg-[#dce9f5] dark:bg-neutral-800">
        <Book color="#2E3C4B" width={22} height={22} />
      </View>
      <View className="flex-1">
        <Text className="text-sm font-semibold text-[#2E3C4B] dark:text-neutral-100">
          {ESSAY_EXAM_COPY.detailTitle}
        </Text>
        <Text className="mt-1 text-xl font-bold text-neutral-900 dark:text-white">
          {question.title}
        </Text>
      </View>
      <Pressable
        onPress={onClose}
        className="size-9 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800"
        accessibilityRole="button"
        accessibilityLabel={ESSAY_EXAM_COPY.closeLabel}
      >
        <XCircle color="#737373" width={20} height={20} />
      </Pressable>
    </View>
  );
}

function QuestionMeta({
  difficultyStyle,
  question,
}: {
  difficultyStyle: DifficultyStyle;
  question: EssayQuestion;
}) {
  return (
    <>
      <View className="mt-5 flex-row gap-2">
        <View className="flex-1">
          <InfoPill label="Danh mục" value={CATEGORY_LABELS[question.category]} />
        </View>
        <View className="flex-1">
          <InfoPill
            label="Độ khó"
            value={DIFFICULTY_LABELS[question.difficulty]}
            className={difficultyStyle.container}
            textClassName={difficultyStyle.text}
          />
        </View>
      </View>

      <View className="mt-3 flex-row items-center gap-1">
        <Clock color="#737373" width={14} height={14} />
        <Text className="text-xs text-neutral-500 dark:text-neutral-400">
          Thời lượng gợi ý:
          {' '}
          {question.estimatedMinutes}
          {' '}
          phút
        </Text>
      </View>
    </>
  );
}

function PromptSection({ question }: { question: EssayQuestion }) {
  return (
    <DetailSection title={ESSAY_EXAM_COPY.questionContentTitle} iconName="essay">
      <View className="rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-800">
        <Text className="text-sm/6 text-neutral-700 dark:text-neutral-200">
          {question.prompt}
        </Text>
      </View>
    </DetailSection>
  );
}

function EditorSection({
  attempt,
  editorError,
}: {
  attempt: EssayAttempt;
  editorError: string | null;
}) {
  return (
    <DetailSection title={ESSAY_EXAM_COPY.editorTitle} iconName="essay">
      <EssayEditor
        value={attempt.answer}
        onChangeText={attempt.setAnswer}
        saveState={attempt.saveState}
        draftUpdatedAt={attempt.draftUpdatedAt}
        disabled={attempt.isSubmitPending || attempt.isDraftLoading}
        error={editorError}
      />
      <Button
        label={ESSAY_EXAM_COPY.submitLabel}
        onPress={attempt.submit}
        loading={attempt.isSubmitPending}
        disabled={attempt.isDraftLoading}
        className="mt-4 bg-[#2E3C4B]"
        textClassName="text-white"
      />
    </DetailSection>
  );
}

function ResultSections({
  attempt,
  question,
}: {
  attempt: EssayAttempt;
  question: EssayQuestion;
}) {
  return (
    <>
      {attempt.latestSubmission && (
        <DetailSection title={ESSAY_EXAM_COPY.feedbackTitle} iconName="book">
          <EssayFeedbackPanel feedback={attempt.latestSubmission.feedback} />
        </DetailSection>
      )}

      {attempt.latestSubmission && (
        <DetailSection title={ESSAY_EXAM_COPY.sampleAnswerTitle} iconName="book">
          <View className="rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-800">
            <Text className="text-sm/6 text-neutral-700 dark:text-neutral-200">
              {question.sampleAnswer}
            </Text>
          </View>
        </DetailSection>
      )}

      <DetailSection title={ESSAY_EXAM_COPY.historyTitle} iconName="book">
        <EssaySubmissionHistory submissions={attempt.submissions} />
      </DetailSection>
    </>
  );
}

export const EssayQuestionDetail = ({
  question,
  visible,
  onClose,
}: EssayQuestionDetailProps) => {
  const attempt = useEssayAttempt(question, visible);
  const difficultyStyle = question
    ? DIFFICULTY_BADGE_CLASSES[question.difficulty]
    : null;
  const editorError = attempt.validationError ?? attempt.submitError;

  if (!visible || !question || !difficultyStyle) {
    return null;
  }

  return (
    <NativeModal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end bg-black/50">
        <Pressable
          onPress={onClose}
          className="absolute inset-0"
          accessibilityRole="button"
          accessibilityLabel="Đóng chi tiết câu hỏi"
        />

        <View className="max-h-[92%] rounded-t-3xl bg-white px-4 pt-3 pb-6 dark:bg-neutral-900">
          <View className="mb-4 h-1.5 w-12 self-center rounded-full bg-neutral-300 dark:bg-neutral-700" />

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingBottom: 24 }}
          >
            <QuestionHeader question={question} onClose={onClose} />
            <QuestionMeta question={question} difficultyStyle={difficultyStyle} />
            <PromptSection question={question} />
            <EditorSection attempt={attempt} editorError={editorError} />
            <ResultSections attempt={attempt} question={question} />
          </ScrollView>
        </View>
      </View>
    </NativeModal>
  );
};
