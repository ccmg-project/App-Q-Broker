// Hook quản lý state của 1 phiên làm bài quiz:
// - Đọc local session đồng bộ khi mount (init state từ storage).
// - Đếm ngược thời gian, set 'timeup' khi hết giờ.
// - Lưu local session sau mỗi thay đổi (debounced).
// - Track visited questions qua mảng indices (deterministic, không cần effect).
//
// Toàn bộ state được derive từ `initialSession` để tránh cascading renders
// theo rule react-hooks/set-state-in-effect.

import type { LocalCustomExam } from './use-custom-exam-flow';

import type { ExamCategoryValue, ExamQuestion } from '@/lib/exams';
import * as React from 'react';

import { getItem, setItem } from '@/lib/storage';
import {
  examToQuestions,
  SESSION_STORAGE_PREFIX,
} from './use-custom-exam-flow';

export type QuizSessionState = {
  local: LocalCustomExam | null;
  setLocal: React.Dispatch<React.SetStateAction<LocalCustomExam | null>>;
  answers: Record<string, string>;
  setAnswers: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  currentIndex: number;
  setCurrentIndex: React.Dispatch<React.SetStateAction<number>>;
  timeLeft: number;
  setTimeLeft: React.Dispatch<React.SetStateAction<number>>;
  viewedIds: Record<string, boolean>;
  visitedIndices: number[];
  setVisitedIndices: React.Dispatch<React.SetStateAction<number[]>>;
  questions: ExamQuestion[];
  totalQuestions: number;
  isLastQuestion: boolean;
  goToQuestion: (nextIndex: number) => void;
  persistSession: (nextAnswers: Record<string, string>, nextIndex: number, nextTimeLeft: number) => void;
};

type UseQuizSessionArgs = {
  category: ExamCategoryValue;
  isResume: boolean;
  onTimeUp: () => void;
};

export function useQuizSession({
  category,
  isResume,
  onTimeUp,
}: UseQuizSessionArgs): QuizSessionState {
  const initialSession = React.useMemo<LocalCustomExam | null>(() => {
    if (typeof window === 'undefined')
      return null;
    return getItem<LocalCustomExam>(`${SESSION_STORAGE_PREFIX}${category}`);
  }, [category]);

  const [local, setLocal] = React.useState<LocalCustomExam | null>(initialSession);

  const [currentIndex, setCurrentIndex] = React.useState(() => {
    if (!initialSession)
      return 0;
    if (!isResume)
      return 0;
    const total = Object.keys(initialSession.exam.questions).length;
    return Math.max(0, Math.min(initialSession.lastQuestionIndex, total - 1));
  });

  const [answers, setAnswers] = React.useState<Record<string, string>>(() => {
    if (!initialSession)
      return {};
    const next: Record<string, string> = {};
    initialSession.userAnswers.forEach((a) => {
      next[a.questionId] = a.chosenOption;
    });
    return next;
  });

  const [timeLeft, setTimeLeft] = React.useState(() =>
    initialSession ? Math.max(0, initialSession.timeLeft) : 0,
  );

  const [visitedIndices, setVisitedIndices] = React.useState<number[]>(() => {
    if (!initialSession)
      return [0];
    if (!isResume)
      return [0];
    const total = Object.keys(initialSession.exam.questions).length;
    const start = Math.max(0, Math.min(initialSession.lastQuestionIndex, total - 1));
    return [start];
  });

  const questions = React.useMemo(
    () => (local ? examToQuestions(local.exam) : []),
    [local],
  );

  const totalQuestions = questions.length;

  const isLastQuestion = currentIndex >= totalQuestions - 1;

  const viewedIds = React.useMemo(() => {
    if (!local)
      return {} as Record<string, boolean>;
    const map: Record<string, boolean> = {};
    visitedIndices.forEach((idx) => {
      const q = questions[idx];
      if (q)
        map[q.id] = true;
    });
    return map;
  }, [local, questions, visitedIndices]);

  const goToQuestion = React.useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(nextIndex, totalQuestions - 1));
      setCurrentIndex(clamped);
      setVisitedIndices((prev) => {
        if (prev.includes(clamped))
          return prev;
        return [...prev, clamped];
      });
    },
    [totalQuestions],
  );

  // Auto-save session mỗi khi đáp án / index đổi (debounced).
  const persistTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const persistSession = React.useCallback(
    (nextAnswers: Record<string, string>, nextIndex: number, nextTimeLeft: number) => {
      if (persistTimerRef.current)
        clearTimeout(persistTimerRef.current);
      persistTimerRef.current = setTimeout(async () => {
        if (!local)
          return;
        const updatedUserAnswers = Object.keys(local.exam.questions).map(qid => ({
          questionId: qid,
          chosenOption: nextAnswers[qid] ?? '',
        }));
        const next: LocalCustomExam = {
          ...local,
          userAnswers: updatedUserAnswers,
          lastQuestionIndex: nextIndex,
          timeLeft: nextTimeLeft,
        };
        await setItem(`${SESSION_STORAGE_PREFIX}${category}`, next);
        setLocal(next);
      }, 250);
    },
    [local, category],
  );

  // Đếm ngược thời gian - callback onTimeUp lấy từ props thay vì set state trực tiếp
  // để tránh hard-coupling với component state.
  const onTimeUpRef = React.useRef(onTimeUp);
  React.useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  React.useEffect(() => {
    if (!local)
      return;
    const id = setInterval(() => {
      setTimeLeft((prev) => {
        const next = Math.max(0, prev - 1);
        if (next === 0) {
          onTimeUpRef.current();
          return 0;
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [local]);

  return {
    local,
    setLocal,
    answers,
    setAnswers,
    currentIndex,
    setCurrentIndex,
    timeLeft,
    setTimeLeft,
    viewedIds,
    visitedIndices,
    setVisitedIndices,
    questions,
    totalQuestions,
    isLastQuestion,
    goToQuestion,
    persistSession,
  };
}
