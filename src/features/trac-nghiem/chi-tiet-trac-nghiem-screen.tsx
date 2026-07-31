import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';

import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';

import { useExamResult } from './api';
import { ReviewQuestionCard } from './components/chi-tiet/review-question-card';
import { QuestionNavBar } from './components/shared/question-nav-bar';
import { ScreenHeader } from './components/shared/screen-header';
import { ErrorState, LoadingState } from './components/shared/screen-state';

export function ChiTietTracNghiemScreen() {
  // `id` là ID bản ghi lịch sử; BE trả kèm snapshot từng câu tại thời điểm nộp
  // bài nên màn xem lại không cần tải lại đề gốc.
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const resultQuery = useExamResult({ variables: { historyId: id ?? '' } });
  const [currentIndex, setCurrentIndex] = React.useState(0);

  if (resultQuery.isPending) {
    return <LoadingState label="Đang tải bài làm…" />;
  }

  if (resultQuery.isError || !resultQuery.data) {
    return <ErrorState error={resultQuery.error} onRetry={resultQuery.refetch} />;
  }

  const questions = resultQuery.data.questions;
  const current = questions[currentIndex];

  if (!current) {
    return <ErrorState error={new Error('Bài làm này không có dữ liệu câu hỏi.')} />;
  }

  const centerActions = (
    <>
      <Pressable className="size-11 items-center justify-center rounded-2xl bg-[#dce9f5]" hitSlop={4}>
        <Text className="text-base">☰</Text>
      </Pressable>
      <Pressable className="size-11 items-center justify-center rounded-2xl bg-[#dce9f5]" hitSlop={4}>
        <Text className="text-base">🔊</Text>
      </Pressable>
    </>
  );

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      <ScreenHeader title="Chi tiết trắc nghiệm" onBack={() => router.back()} />

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <ReviewQuestionCard
          key={current.question.id}
          question={current.question}
          userAnswer={current.chosenKey}
        />
      </ScrollView>

      <QuestionNavBar
        currentIndex={currentIndex}
        total={questions.length}
        onPrev={() => setCurrentIndex(i => i - 1)}
        onNext={() => setCurrentIndex(i => i + 1)}
        centerActions={centerActions}
      />
    </View>
  );
}
