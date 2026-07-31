import type { ActiveCustomExam } from './store';

import { useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';

import { FocusAwareStatusBar, showErrorMessage, View } from '@/components/ui';
import { getApiErrorMessage } from '@/lib/api';

import { useDeleteCustomExam, useSubmitCustomExam } from './api';
import { ExamCenterActions } from './components/lam-bai/exam-center-actions';
import { ExamHeaderBar } from './components/lam-bai/exam-header-bar';
import { QuestionCard } from './components/lam-bai/question-card';
import { SubmitConfirmModal } from './components/lam-bai/submit-confirm-modal';
import { SubmittingModal } from './components/lam-bai/submitting-modal';
import { QuestionNavBar } from './components/shared/question-nav-bar';
import { ErrorState } from './components/shared/screen-state';
import { HuyDeModal } from './components/tu-luyen/huy-de-modal';
import { useExamSession } from './hooks/use-exam-session';
import { useCustomExamStore } from './store';

/**
 * Làm bài đề tự luyện (custom exam). Nội dung đề được `POST /custom-exams` trả
 * sẵn và giữ trong `useCustomExamStore`, nên màn này không tải gì từ mạng khi
 * mở — chỉ đọc store rồi chạy phiên làm bài.
 */
export function LamBaiTuLuyenScreen() {
  const active = useCustomExamStore.use.active();
  const router = useRouter();

  if (!active) {
    // Vào thẳng route mà chưa tạo đề (ví dụ deep-link hoặc reload) → quay lại.
    return (
      <ErrorState
        error={new Error('Chưa có đề tự luyện nào. Vui lòng tạo đề mới.')}
        onRetry={() => router.back()}
      />
    );
  }

  return <TuLuyenSessionView active={active} />;
}

function TuLuyenSessionView({ active }: { active: ActiveCustomExam }) {
  const { exam, questions, category } = active;
  const router = useRouter();
  const clearActive = useCustomExamStore.use.clear();

  const submitMutation = useSubmitCustomExam();
  const deleteMutation = useDeleteCustomExam();

  // Dọn store khi rời màn (nộp xong hoặc thoát) để không giữ đề cũ lại.
  React.useEffect(() => () => clearActive(), [clearActive]);

  const session = useExamSession({
    exam,
    questions,
    category,
    persistProgress: false,
    idempotencyScope: 'custom-exam-submit',
    submitter: {
      isPending: submitMutation.isPending,
      submit: async ({ answers, questions: qs, elapsed, startedAt, idempotencyKey }) => {
        const result = await submitMutation.mutateAsync({
          idempotencyKey,
          category,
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

  // Thoát đề tự luyện = xoá đề trên BE (mỗi danh mục chỉ giữ một đề).
  async function handleExit() {
    try {
      await deleteMutation.mutateAsync({ category });
    }
    catch (error) {
      // Xoá lỗi cũng vẫn cho thoát, nhưng báo để người dùng biết đề có thể còn.
      showErrorMessage(getApiErrorMessage(error));
    }
    finally {
      session.setShowExit(false);
      clearActive();
      router.back();
    }
  }

  if (!currentQuestion) {
    return <ErrorState error={new Error('Đề tự luyện này chưa có câu hỏi nào.')} />;
  }

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      <ExamHeaderBar
        title="Đề tự luyện"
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

      <HuyDeModal
        visible={session.showExit}
        loading={deleteMutation.isPending}
        onCancel={() => session.setShowExit(false)}
        onExit={handleExit}
      />

      <SubmittingModal visible={session.submitting} />
    </View>
  );
}
