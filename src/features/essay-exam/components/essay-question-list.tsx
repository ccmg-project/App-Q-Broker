/* eslint-disable antfu/top-level-function */
import type { EssayQuestion, EssaySubmission } from '@/features/essay-exam/types/essay-question.type';
import * as React from 'react';
import { FlatList } from 'react-native';

import { ActivityIndicator, Button, Text, View } from '@/components/ui';
import { EmptyState } from '@/features/essay-exam/components/empty-state';
import { EssayQuestionCard } from '@/features/essay-exam/components/essay-question-card';
import { ESSAY_EXAM_COPY } from '@/features/essay-exam/constants/essay-exam.constant';

type EssayQuestionListProps = {
  questions: EssayQuestion[];
  submissions: EssaySubmission[];
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onSelectQuestion: (question: EssayQuestion) => void;
};

function getSubmissionCount(submissions: EssaySubmission[], questionId: string) {
  return submissions.filter(submission => submission.questionId === questionId).length;
}

export const EssayQuestionList = ({
  questions,
  submissions,
  isLoading = false,
  error,
  onRetry,
  onSelectQuestion,
}: EssayQuestionListProps) => {
  const renderItem = React.useCallback(
    ({ item, index }: { item: EssayQuestion; index: number }) => (
      <EssayQuestionCard
        question={item}
        order={index + 1}
        onPress={onSelectQuestion}
        submissionCount={getSubmissionCount(submissions, item.id)}
      />
    ),
    [onSelectQuestion, submissions],
  );

  if (isLoading) {
    return (
      <View className="min-h-[320px] flex-1 items-center justify-center px-6">
        <ActivityIndicator />
        <Text className="mt-3 text-sm text-neutral-500 dark:text-neutral-400">
          {ESSAY_EXAM_COPY.loadingTitle}
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View className="min-h-[320px] flex-1 items-center justify-center px-6">
        <EmptyState
          title={ESSAY_EXAM_COPY.errorTitle}
          description={error}
        />
        {onRetry && (
          <Button
            label={ESSAY_EXAM_COPY.retryLabel}
            onPress={onRetry}
            className="mt-2"
          />
        )}
      </View>
    );
  }

  return (
    <FlatList
      data={questions}
      keyExtractor={item => item.id}
      renderItem={renderItem}
      style={{ flex: 1 }}
      ListEmptyComponent={(
        <EmptyState
          title={ESSAY_EXAM_COPY.emptyTitle}
          description={ESSAY_EXAM_COPY.emptyDescription}
        />
      )}
      contentContainerStyle={{ paddingTop: 8, paddingBottom: 32 }}
      showsVerticalScrollIndicator={false}
    />
  );
};
