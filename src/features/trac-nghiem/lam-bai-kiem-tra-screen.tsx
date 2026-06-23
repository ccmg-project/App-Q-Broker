import { useLocalSearchParams } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';

import { FocusAwareStatusBar, Text, View } from '@/components/ui';

import { ExamCenterActions } from './components/lam-bai/exam-center-actions';
import { ExamHeaderBar } from './components/lam-bai/exam-header-bar';
import { ExitConfirmModal } from './components/lam-bai/exit-confirm-modal';
import { QuestionCard } from './components/lam-bai/question-card';
import { SubmitConfirmModal } from './components/lam-bai/submit-confirm-modal';
import { SubmittingModal } from './components/lam-bai/submitting-modal';
import { QuestionNavBar } from './components/shared/question-nav-bar';
import { useExamSession } from './hooks/use-exam-session';
import { getExamById, getQuestionsByExamId } from './mock-data';

export function LamBaiKiemTraScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const exam = getExamById(id ?? '');
  const questions = React.useMemo(() => getQuestionsByExamId(id ?? ''), [id]);

  const session = useExamSession(exam, questions);
  const { currentQuestion } = session;

  if (!exam || !currentQuestion) {
    return (
      <View className="flex-1 items-center justify-center bg-[#eef3f8]">
        <Text className="text-neutral-500">Không tìm thấy đề thi.</Text>
      </View>
    );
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
