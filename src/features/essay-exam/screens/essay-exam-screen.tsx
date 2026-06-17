/* eslint-disable antfu/top-level-function */
import type { EssayQuestion } from '@/features/essay-exam/types/essay-question.type';
import { useRouter } from 'expo-router';
import * as React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  FocusAwareStatusBar,
  Input,
  Pressable,
  Text,
  View,
} from '@/components/ui';
import { Chevron, XCircle } from '@/components/ui/icons';
import { EssayQuestionList } from '@/features/essay-exam/components/essay-question-list';
import { ESSAY_EXAM_COPY } from '@/features/essay-exam/constants/essay-exam.constant';
import { useEssayQuestions } from '@/features/essay-exam/hooks/use-essay-questions';
import { useEssaySubmissions } from '@/features/essay-exam/hooks/use-essay-submissions';

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : 'Vui lòng thử lại sau ít phút.';
}

export const EssayExamScreen = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = React.useState('');
  const deferredSearch = React.useDeferredValue(search);
  const questionsQuery = useEssayQuestions(deferredSearch);
  const submissionsQuery = useEssaySubmissions();
  const questionCount = questionsQuery.data?.length ?? 0;

  const handleSelectQuestion = React.useCallback((question: EssayQuestion) => {
    router.push({
      pathname: '/tu-luan/chi-tiet/[id]',
      params: { id: question.id },
    });
  }, [router]);

  return (
    <View className="flex-1 bg-[#eff4f8] dark:bg-[#252728]" style={{ flex: 1 }}>
      <FocusAwareStatusBar />

      <View
        className="border-b border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800"
        style={{ paddingTop: insets.top }}
      >
        <View className="flex-row items-center px-2 pb-3">
          <Pressable onPress={() => router.back()} className="p-2" hitSlop={8}>
            <Chevron left color="#2E3C4B" width={24} height={24} />
          </Pressable>

          <Text className="flex-1 text-center text-base font-semibold text-neutral-900 dark:text-white">
            {ESSAY_EXAM_COPY.title}
          </Text>

          <View className="flex-row items-center">
            <Pressable className="p-2" hitSlop={8}>
              <Text className="text-sm text-neutral-600 dark:text-neutral-300">...</Text>
            </Pressable>
            <Pressable onPress={() => router.back()} className="p-2" hitSlop={8}>
              <XCircle color="#737373" width={18} height={18} />
            </Pressable>
          </View>
        </View>

        <View className="px-4 pb-4">
          <Input
            value={search}
            onChangeText={setSearch}
            placeholder={ESSAY_EXAM_COPY.searchPlaceholder}
            returnKeyType="search"
          />
        </View>
      </View>

      <View className="mx-4 mt-4 mb-2 flex-row items-center justify-between">
        <Text className="text-sm font-semibold text-neutral-800 dark:text-white">
          {ESSAY_EXAM_COPY.listTitle}
        </Text>
        <Text className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
          {questionCount}
          {' '}
          câu
        </Text>
      </View>

      <View className="flex-1">
        <EssayQuestionList
          questions={questionsQuery.data ?? []}
          submissions={submissionsQuery.data ?? []}
          isLoading={questionsQuery.isLoading}
          error={questionsQuery.error ? getErrorMessage(questionsQuery.error) : null}
          onRetry={() => void questionsQuery.refetch()}
          onSelectQuestion={handleSelectQuestion}
        />
      </View>
    </View>
  );
};
