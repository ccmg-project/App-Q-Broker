import type { Exam, ExamCategory, Question } from './types';

import { useLocalSearchParams } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';

import { FocusAwareStatusBar, View } from '@/components/ui';

import { useExam, useExamQuestions, useSubmitExam } from './api';
import { ExamCenterActions } from './components/lam-bai/exam-center-actions';
import { ExamHeaderBar } from './components/lam-bai/exam-header-bar';
import { ExitConfirmModal } from './components/lam-bai/exit-confirm-modal';
import { QuestionCard } from './components/lam-bai/question-card';
import { SubmitConfirmModal } from './components/lam-bai/submit-confirm-modal';
import { SubmittingModal } from './components/lam-bai/submitting-modal';
import { QuestionNavBar } from './components/shared/question-nav-bar';
import { ErrorState, LoadingState } from './components/shared/screen-state';
import { useExamSession } from './hooks/use-exam-session';

export function LamBaiKiemTraScreen() {
  const { id, category } = useLocalSearchParams<{
    id: string;
    category: ExamCategory;
    resume?: string;
  }>();

  const examId = id ?? '';
  const examCategory = category ?? 'co-so';

  const examQuery = useExam({ variables: { category: examCategory, examId } });
  const questionIds = examQuery.data?.questionIds ?? [];
  const questionsQuery = useExamQuestions({
    variables: { examId, questionIds },
    // Chỉ chạy sau khi đã biết bộ đề gồm những câu nào.
    enabled: questionIds.length > 0,
  });

  if (examQuery.isError) {
    return <ErrorState error={examQuery.error} onRetry={examQuery.refetch} />;
  }

  if (questionsQuery.isError) {
    return (
      <ErrorState error={questionsQuery.error} onRetry={questionsQuery.refetch} />
    );
  }

  if (!examQuery.data || !questionsQuery.data) {
    return <LoadingState label="Đang chuẩn bị đề thi…" />;
  }

  // Chỉ mount phiên làm bài khi đã có đủ đề + câu hỏi: đồng hồ đếm ngược lấy
  // tổng thời gian ngay ở render đầu tiên nên không thể khởi tạo với giá trị tạm.
  return (
    <ExamSessionView
      exam={examQuery.data}
      questions={questionsQuery.data}
      category={examCategory}
    />
  );
}

type ExamSessionViewProps = {
  exam: Exam;
  questions: Question[];
  category: ExamCategory;
};

function ExamSessionView({ exam, questions, category }: ExamSessionViewProps) {
  const submitMutation = useSubmitExam();
  const session = useExamSession({
    exam,
    questions,
    category,
    idempotencyScope: 'exam-submit',
    submitter: {
      isPending: submitMutation.isPending,
      submit: async ({ answers, questions: qs, elapsed, startedAt, idempotencyKey }) => {
        const result = await submitMutation.mutateAsync({
          examId: exam.id,
          idempotencyKey,
          // BE luôn chấm lại điểm, số này chỉ để đối chiếu.
          correctCount: qs.filter(q => answers[q.id] === q.correctKey).length,
          totalQuestions: qs.length,
          timeTakenSeconds: elapsed,
          startedAt,
          questionOrder: qs.map(q => q.id),
          userAnswers: qs.map(q => ({
            questionId: q.id,
            chosenOption: answers[q.id] ?? '',
            displayOrder: q.options.map(option => option.key),
          })),
        });
        return { historyId: result.historyId };
      },
    },
  });
  const { currentQuestion } = session;

  if (!currentQuestion) {
    return <ErrorState error={new Error('Đề thi này chưa có câu hỏi nào.')} />;
  }

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      <ExamHeaderBar
        title="Làm bài kiểm tra"
        timerDisplay={session.timerDisplay}
        answeredCount={session.answeredCount}
        totalCount={questions.length}
        onBack={() => session.setShowExit(true)}
        onSubmit={session.handleSubmit}
      />

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <QuestionCard
          question={currentQuestion}
          selectedKey={session.answers[currentQuestion.id]}
          onSelect={session.selectAnswer}
        />
      </ScrollView>

      <QuestionNavBar
        currentIndex={session.currentIndex}
        total={questions.length}
        onPrev={() => session.setCurrentIndex(i => i - 1)}
        onNext={() => session.setCurrentIndex(i => i + 1)}
        centerActions={<ExamCenterActions />}
      />

      <SubmitConfirmModal
        visible={session.showConfirm}
        onContinue={() => session.setShowConfirm(false)}
        onSubmit={session.submitExam}
      />

      <ExitConfirmModal
        visible={session.showExit}
        onCancel={() => session.setShowExit(false)}
        onExit={session.confirmExit}
      />

      <SubmittingModal visible={session.submitting} />
    </View>
  );
}
