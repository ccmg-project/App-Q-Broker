import { useLocalSearchParams } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';

import { FocusAwareStatusBar, Text, View } from '@/components/ui';

import { QuestionNavBar } from './components/shared/question-nav-bar';
import { ExamCenterActions } from './components/take-exam/exam-center-actions';
import { ExamHeaderBar } from './components/take-exam/exam-header-bar';
import { ExitConfirmModal } from './components/take-exam/exit-confirm-modal';
import { QuestionCard } from './components/take-exam/question-card';
import { SubmitConfirmModal } from './components/take-exam/submit-confirm-modal';
import { SubmittingModal } from './components/take-exam/submitting-modal';
import { useExamSession } from './hooks/use-exam-session';
import { getExamById, getQuestionsByExamId } from './mock-data';

export function TakeExamScreen() {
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
