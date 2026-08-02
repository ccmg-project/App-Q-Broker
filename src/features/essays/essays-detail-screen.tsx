import type { EssaysQuestion, QuestionCategory } from './types';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';

import { toEssayError, useEssays } from '@/lib/essays';
import { HintSection } from './components/hint-section';
import { QuestionDetailCard } from './components/question-detail-card';
import { QuestionNavBar } from './components/question-nav-bar';
import {

  toApiCategory,
  toEssaysQuestions,
} from './types';

export function EssaysDetailScreen() {
  const { id, category } = useLocalSearchParams<{ id: string; category: QuestionCategory }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const activeCategory: QuestionCategory = category ?? 'co-so';
  const apiCategory = toApiCategory(activeCategory);

  // Lấy list theo category để có prev/next trong cùng nhóm.
  const { data, isLoading, isError } = useEssays({ category: apiCategory });

  const questions = React.useMemo<EssaysQuestion[]>(
    () => (data ? toEssaysQuestions(data) : []),
    [data],
  );

  // id từ URL được dùng để xác định câu ban đầu; prev/next điều khiển index cục bộ.
  // Tách `urlIndex` (từ URL) và `localIndex` (do prev/next) để tránh setState trong effect.
  const urlIndex = React.useMemo(
    () => {
      const found = questions.findIndex(q => q.id === id);
      return found >= 0 ? found : 0;
    },
    [id, questions],
  );

  // Lazy init - chỉ chạy 1 lần khi mount, sau đó prev/next điều khiển localIndex.
  const [localIndex, setLocalIndex] = React.useState(() => urlIndex);
  const [lastSyncedUrlIndex, setLastSyncedUrlIndex] = React.useState(urlIndex);

  // Đồng bộ localIndex khi URL thực sự thay đổi (vd: deep link, refetch làm list đổi).
  if (urlIndex !== lastSyncedUrlIndex) {
    setLastSyncedUrlIndex(urlIndex);
    setLocalIndex(urlIndex);
  }

  const currentIndex = localIndex;
  const currentQuestion = questions[currentIndex];

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-neutral-100 dark:bg-neutral-900">
        <Text className="text-neutral-500">Đang tải câu hỏi...</Text>
      </View>
    );
  }

  if (isError) {
    const message = toEssayError(new Error('request failed')).message;
    return (
      <View className="flex-1 items-center justify-center bg-neutral-100 dark:bg-neutral-900">
        <Text className="text-neutral-500">{message}</Text>
      </View>
    );
  }

  if (!currentQuestion) {
    return (
      <View className="flex-1 items-center justify-center bg-neutral-100 dark:bg-neutral-900">
        <Text className="text-neutral-500">Không tìm thấy câu hỏi.</Text>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="flex-row items-center border-b border-neutral-200 bg-white px-2 dark:border-neutral-700 dark:bg-neutral-800"
        style={{ paddingTop: insets.top, paddingBottom: 12 }}
      >
        <Pressable onPress={() => router.back()} className="p-2" hitSlop={8}>
          <Text className="text-lg text-neutral-800 dark:text-white">←</Text>
        </Pressable>
        <View className="flex-1 items-center">
          <Text className="text-base font-semibold text-neutral-900 dark:text-white">
            Chi tiết câu hỏi
          </Text>
          <Text className="text-xs text-neutral-400 dark:text-neutral-500">
            CÂU
            {' '}
            {currentIndex + 1}
            {' '}
            /
            {' '}
            {questions.length}
          </Text>
        </View>
        <View className="flex-row items-center">
          <Pressable className="p-2" hitSlop={8}>
            <Text className="text-sm text-neutral-600 dark:text-neutral-300">•••</Text>
          </Pressable>
          <Pressable onPress={() => router.back()} className="p-2" hitSlop={8}>
            <Text className="text-base text-neutral-600 dark:text-neutral-300">✕</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Question */}
        <QuestionDetailCard question={currentQuestion} />

        {/* Hints */}
        {currentQuestion.hints.length > 0 && (
          <View className="mt-4">
            <HintSection hints={currentQuestion.hints} />
          </View>
        )}
      </ScrollView>

      <QuestionNavBar
        currentIndex={currentIndex}
        total={questions.length}
        onPrev={() => setLocalIndex(i => i - 1)}
        onNext={() => setLocalIndex(i => i + 1)}
      />
    </View>
  );
}
