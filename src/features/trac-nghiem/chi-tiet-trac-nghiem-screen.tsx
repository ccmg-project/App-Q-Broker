import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';

import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';

import { ReviewQuestionCard } from './components/chi-tiet/review-question-card';
import { QuestionNavBar } from './components/shared/question-nav-bar';
import { ScreenHeader } from './components/shared/screen-header';
import { getExamById, getQuestionsByExamId } from './mock-data';

export function ChiTietTracNghiemScreen() {
  const { id, answers: answersParam } = useLocalSearchParams<{
    id: string;
    answers: string;
  }>();
  const router = useRouter();

  const exam = getExamById(id ?? '');
  const questions = React.useMemo(() => getQuestionsByExamId(id ?? ''), [id]);

  const answers: Record<string, string> = React.useMemo(() => {
    try {
      return JSON.parse(answersParam ?? '{}');
    }
    catch {
      return {};
    }
  }, [answersParam]);

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const currentQuestion = questions[currentIndex];

  if (!exam || !currentQuestion) {
    return (
      <View className="flex-1 items-center justify-center bg-[#eef3f8]">
        <Text className="text-neutral-500">Không tìm thấy đề thi.</Text>
      </View>
    );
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
    <View className="flex-1 bg-[#eef3f8] dark:bg-neutral-900">
      <FocusAwareStatusBar />

      <ScreenHeader title="Chi tiết trắc nghiệm" onBack={() => router.back()} />

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <ReviewQuestionCard
          question={currentQuestion}
          userAnswer={answers[currentQuestion.id]}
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
