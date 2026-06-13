import type { QuestionCategory } from './types';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';

import { HintSection } from './components/hint-section';
import { QuestionDetailCard } from './components/question-detail-card';
import { QuestionNavBar } from './components/question-nav-bar';
import { TU_LUAN_QUESTIONS } from './mock-data';

export function ChiTietTuLuanScreen() {
  const { id, category } = useLocalSearchParams<{ id: string; category: QuestionCategory }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // Filter questions by category so Prev/Next navigates within same category
  const questions = React.useMemo(() => {
    return TU_LUAN_QUESTIONS.filter(q => q.category === (category ?? 'co-so'));
  }, [category]);

  const initialIndex = React.useMemo(
    () => Math.max(0, questions.findIndex(q => q.id === id)),
    [id, questions],
  );

  const [currentIndex, setCurrentIndex] = React.useState(initialIndex);
  const currentQuestion = questions[currentIndex];

  if (!currentQuestion) {
    return (
      <View className="flex-1 items-center justify-center bg-neutral-100 dark:bg-neutral-900">
        <Text className="text-neutral-500">Không tìm thấy câu hỏi.</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-neutral-100 dark:bg-neutral-900">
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
        onPrev={() => setCurrentIndex(i => i - 1)}
        onNext={() => setCurrentIndex(i => i + 1)}
      />
    </View>
  );
}
