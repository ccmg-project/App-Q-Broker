import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';

import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';

import { Bookmark, Speaker } from '@/components/ui/icons';
import { ExamHeaderBar } from './components/lam-bai/exam-header-bar';
import { QuestionCard } from './components/lam-bai/question-card';
import { QuestionNavBar } from './components/shared/question-nav-bar';
import { useCountdown } from './hooks/use-countdown';
import { getExamById, getQuestionsByExamId } from './mock-data';

export function LamBaiKiemTraScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const exam = getExamById(id ?? '');
  const questions = React.useMemo(() => getQuestionsByExamId(id ?? ''), [id]);

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});

  const { display: timerDisplay, elapsed } = useCountdown(
    (exam?.durationMinutes ?? 120) * 60,
  );

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;

  function selectAnswer(key: string) {
    if (!currentQuestion)
      return;
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: key }));
  }

  function handleSubmit() {
    router.replace({
      pathname: '/trac-nghiem/ket-qua/[id]',
      params: {
        id: exam!.id,
        answers: JSON.stringify(answers),
        elapsed: String(elapsed),
      },
    });
  }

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
        <Text className="text-base">
          <Speaker />
        </Text>
      </Pressable>
      <Pressable className="size-11 items-center justify-center rounded-2xl bg-[#dce9f5]" hitSlop={4}>
        <Text className="text-base">
          <Bookmark />
        </Text>
      </Pressable>
    </>
  );

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      <ExamHeaderBar
        title="Làm bài kiểm tra"
        timerDisplay={timerDisplay}
        answeredCount={answeredCount}
        totalCount={questions.length}
        onBack={() => router.back()}
        onSubmit={handleSubmit}
      />

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <QuestionCard
          question={currentQuestion}
          selectedKey={answers[currentQuestion.id]}
          onSelect={selectAnswer}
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
