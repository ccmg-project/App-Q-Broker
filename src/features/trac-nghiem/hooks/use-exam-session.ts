import type { Exam, Question } from '../types';

import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';

import {
  addHistoryRecord,
  clearExamProgress,
  getExamProgress,
  saveExamProgress,
} from '../storage';
import { useCountdown } from './use-countdown';

type CompletedAttempt = {
  examId: string;
  questionCount: number;
  questions: Question[];
  answers: Record<string, string>;
  elapsed: number;
};

// Ghi lại lượt vừa hoàn thành vào lịch sử (mock: lưu cục bộ).
function recordCompletedAttempt({
  examId,
  questionCount,
  questions,
  answers,
  elapsed,
}: CompletedAttempt) {
  const correctCount = questions.filter(q => answers[q.id] === q.correctKey).length;
  const now = new Date();
  addHistoryRecord({
    id: `h-${Date.now()}`,
    examId,
    date: `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`,
    score: correctCount,
    totalQuestions: questionCount,
    durationSeconds: elapsed,
    answers,
  });
}

/**
 * Quản lý toàn bộ phiên làm bài: đáp án, vị trí câu, đồng hồ, các dialog
 * nộp bài / thoát, khôi phục tiến độ khi "tiếp tục", lưu tiến độ khi thoát
 * và ghi lịch sử khi hoàn thành.
 */
export function useExamSession(exam: Exam | undefined, questions: Question[]) {
  const router = useRouter();
  const { resume } = useLocalSearchParams<{ resume?: string }>();

  const examId = exam?.id ?? '';
  const durationMinutes = exam?.durationMinutes ?? 120;
  const questionCount = exam?.questionCount ?? questions.length;

  // Khôi phục tiến độ đã lưu khi người dùng chọn "Tiếp tục".
  const saved = React.useMemo(
    () => (resume === '1' ? getExamProgress(examId) : null),
    [resume, examId],
  );

  const [currentIndex, setCurrentIndex] = React.useState(saved?.currentIndex ?? 0);
  const [answers, setAnswers] = React.useState<Record<string, string>>(saved?.answers ?? {});
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [showExit, setShowExit] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  const { display: timerDisplay, elapsed } = useCountdown(
    durationMinutes * 60,
    saved?.elapsed ?? 0,
  );

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;

  // Dọn timer giả lập nộp bài khi unmount.
  const submitTimerRef = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  React.useEffect(() => () => clearTimeout(submitTimerRef.current), []);

  function selectAnswer(key: string) {
    if (!currentQuestion)
      return;
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: key }));
  }

  // Mock: giả lập hệ thống ghi nhận bài làm rồi chuyển sang trang kết quả.
  function submitExam() {
    setShowConfirm(false);
    setSubmitting(true);
    recordCompletedAttempt({ examId, questionCount, questions, answers, elapsed });
    clearExamProgress(examId);
    submitTimerRef.current = setTimeout(() => {
      router.replace({
        pathname: '/trac-nghiem/ket-qua/[id]',
        params: {
          id: examId,
          answers: JSON.stringify(answers),
          elapsed: String(elapsed),
        },
      });
    }, 1800);
  }

  function handleSubmit() {
    // Chưa trả lời hết câu hỏi → hỏi xác nhận trước.
    if (answeredCount < questions.length) {
      setShowConfirm(true);
      return;
    }
    submitExam();
  }

  // Lưu tiến độ rồi thoát để có thể tiếp tục sau.
  function confirmExit() {
    saveExamProgress({
      examId,
      answers,
      currentIndex,
      elapsed,
      updatedAt: Date.now(),
    });
    setShowExit(false);
    router.back();
  }

  return {
    currentIndex,
    setCurrentIndex,
    answers,
    currentQuestion,
    answeredCount,
    timerDisplay,
    showConfirm,
    setShowConfirm,
    showExit,
    setShowExit,
    submitting,
    selectAnswer,
    handleSubmit,
    submitExam,
    confirmExit,
  };
}
