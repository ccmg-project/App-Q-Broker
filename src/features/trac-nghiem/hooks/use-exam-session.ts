import type { Exam, ExamCategory, Question } from '../types';

import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';

import { showErrorMessage } from '@/components/ui';
import { createIdempotencyKey, getApiErrorMessage } from '@/lib/api';
import { clearExamProgress, getExamProgress, saveExamProgress } from '../storage';
import { useCountdown } from './use-countdown';

/** Dữ liệu một lượt làm bài mà `submitter` cần để dựng request nộp lên BE. */
export type ExamSubmitPayload = {
  answers: Record<string, string>;
  questions: Question[];
  /** Thời gian đã làm, tính bằng giây. */
  elapsed: number;
  /** ISO timestamp lúc bắt đầu làm bài. */
  startedAt: string;
  /** Idempotency-Key giữ nguyên suốt lượt nộp (kể cả khi retry). */
  idempotencyKey: string;
};

/**
 * Chiến lược nộp bài, do màn hình cung cấp — nhờ vậy cùng một phiên làm bài
 * dùng được cho cả đề thường (`POST /exams/:examId/submit`) lẫn đề tự luyện
 * (`POST /custom-exams/submit`).
 */
export type ExamSubmitter = {
  isPending: boolean;
  submit: (payload: ExamSubmitPayload) => Promise<{ historyId: string }>;
};

type UseExamSessionOptions = {
  exam: Exam;
  questions: Question[];
  category: ExamCategory;
  submitter: ExamSubmitter;
  /**
   * Lưu tiến độ dang dở vào MMKV để cho phép "tiếp tục" sau (đề thường).
   * Đề tự luyện là phiên dùng-một-lần nên tắt. Mặc định `true`.
   */
  persistProgress?: boolean;
  /** Prefix cho Idempotency-Key, giúp phân biệt loại đề khi debug. */
  idempotencyScope?: string;
};

/**
 * Quản lý toàn bộ phiên làm bài: đáp án, vị trí câu, đồng hồ, các dialog
 * nộp bài / thoát, khôi phục tiến độ khi "tiếp tục", lưu tiến độ khi thoát
 * và nộp bài lên BE khi hoàn thành.
 *
 * Hook chỉ được mount khi `exam` và `questions` đã tải xong, vì đồng hồ đếm
 * ngược lấy tổng thời gian ngay ở lần render đầu tiên.
 */
export function useExamSession({
  exam,
  questions,
  category,
  submitter,
  persistProgress = true,
  idempotencyScope = 'exam-submit',
}: UseExamSessionOptions) {
  const router = useRouter();
  const { resume } = useLocalSearchParams<{ resume?: string }>();

  const examId = exam.id;

  // Khôi phục tiến độ đã lưu khi người dùng chọn "Tiếp tục".
  const saved = React.useMemo(
    () =>
      resume === '1' && persistProgress ? getExamProgress(examId) : null,
    [resume, examId, persistProgress],
  );

  const [currentIndex, setCurrentIndex] = React.useState(saved?.currentIndex ?? 0);
  const [answers, setAnswers] = React.useState<Record<string, string>>(saved?.answers ?? {});
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [showExit, setShowExit] = React.useState(false);

  const { display: timerDisplay, elapsed } = useCountdown(
    exam.durationMinutes * 60,
    saved?.elapsed ?? 0,
  );

  // Cùng một lượt thi phải giữ nguyên key khi retry, nếu không BE sẽ ghi thành
  // hai lượt khác nhau.
  const idempotencyKeyRef = React.useRef(createIdempotencyKey(idempotencyScope));
  const startedAtRef = React.useRef(new Date().toISOString());

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;

  function selectAnswer(key: string) {
    if (!currentQuestion)
      return;
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: key }));
  }

  async function submitExam() {
    setShowConfirm(false);
    try {
      const { historyId } = await submitter.submit({
        answers,
        questions,
        elapsed,
        startedAt: startedAtRef.current,
        idempotencyKey: idempotencyKeyRef.current,
      });
      if (persistProgress) {
        clearExamProgress(examId);
      }
      router.replace({
        pathname: '/trac-nghiem/ket-qua/[id]',
        params: { id: historyId, category },
      });
    }
    catch (error) {
      showErrorMessage(getApiErrorMessage(error));
    }
  }

  function handleSubmit() {
    // Chưa trả lời hết câu hỏi → hỏi xác nhận trước.
    if (answeredCount < questions.length) {
      setShowConfirm(true);
      return;
    }
    submitExam();
  }

  // Lưu tiến độ rồi thoát để có thể tiếp tục sau (chỉ với đề thường).
  function confirmExit() {
    if (persistProgress) {
      saveExamProgress({
        examId,
        answers,
        currentIndex,
        elapsed,
        updatedAt: Date.now(),
      });
    }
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
    submitting: submitter.isPending,
    selectAnswer,
    handleSubmit,
    submitExam,
    confirmExit,
  };
}
