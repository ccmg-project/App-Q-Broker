// Hook quản lý luồng đề thi tự luyện:
// - Lưu/đọc session vào storage (MMKV) để user có thể tiếp tục sau khi thoát app.
// - Tạo đề mới, xoá đề dở, xử lý xung đột giữa local session và server.
// - State machine: idle → loading → ready → creating/deleting → error.

import type { ExamTab } from '../types';

import type { Exam, ExamCategoryValue, ExamQuestion } from '@/lib/exams';
import * as React from 'react';
import { toExamError, useCreateCustomExam, useDeleteCustomExam } from '@/lib/exams';
import { examLog } from '@/lib/exams/logger';

import { getLanguage } from '@/lib/i18n';
import { getItem, removeItem, setItem } from '@/lib/storage';
import { toApiCategory } from '../types';

export const SESSION_STORAGE_PREFIX = 'CURRENT_CUSTOM_EXAM_';
const EXAM_COUNTER_KEY_PREFIX = 'EXAM_COUNTER_';

function getExamCounterKey(category: ExamCategoryValue) {
  return `${EXAM_COUNTER_KEY_PREFIX}${category}`;
}

export function getNextExamNumber(category: ExamCategoryValue): number {
  const key = getExamCounterKey(category);
  const current = getItem<number>(key) ?? 0;
  return current + 1;
}

export function getCategoryLabel(category: ExamCategoryValue): string {
  return category === 'CO_SO' ? 'Cơ sở' : 'Chuyên môn';
}

async function incrementExamCounter(category: ExamCategoryValue): Promise<number> {
  const key = getExamCounterKey(category);
  const current = getItem<number>(key) ?? 0;
  const next = current + 1;
  await setItem(key, next);
  return next;
}

export type LocalCustomExam = {
  exam: Exam;
  startedAt: number;
  timeLeft: number;
  lastQuestionIndex: number;
  userAnswers: Array<{ questionId: string; chosenOption: string }>;
  category: ExamCategoryValue;
  /** Ngôn ngữ dùng để tạo đề - cần thiết khi submit để BE trả bản dịch đúng. */
  createdLang?: string;
};

type UseCustomExamFlowState = {
  status: 'idle' | 'loading' | 'creating' | 'deleting';
  error: string | null;
};

type UseCustomExamFlowResult = {
  state: UseCustomExamFlowState;
  localExam: LocalCustomExam | null;
  /**
   * Đảm bảo đề thi tồn tại cho `tab`.
   * - Nếu local session tồn tại và đúng tab → trả về local.
   * - Nếu có local của tab khác → conflict (caller mở modal).
   * - Nếu không có local → gọi API tạo mới và lưu local.
   */
  ensureExamForTab: (tab: ExamTab) => Promise<{
    kind: 'resume' | 'created';
    exam: Exam;
    local: LocalCustomExam;
  } | { kind: 'conflict'; currentTab: ExamTab } | null>;
  /** Bắt đầu tạo đề mới cho `tab`, trả về local nếu OK. */
  createExam: (tab: ExamTab, name?: string) => Promise<LocalCustomExam | null>;
  /** Cập nhật session vào storage. */
  persistSession: (local: LocalCustomExam) => Promise<void>;
  /** Xoá local session của `tab`. */
  clearLocalExam: (tab: ExamTab) => Promise<void>;
  /** Refresh lại từ storage (vd: khi quay lại màn). */
  refreshFromStorage: (activeTab: ExamTab) => void;
};

function storageKey(category: ExamCategoryValue) {
  return `${SESSION_STORAGE_PREFIX}${category}`;
}

function readLocalExam(category: ExamCategoryValue): LocalCustomExam | null {
  const key = storageKey(category);
  const value = getItem<LocalCustomExam>(key);
  if (!value || !value.exam)
    return null;
  return value;
}

function totalDurationSeconds(exam: Exam) {
  return exam.durationSeconds > 0
    ? exam.durationSeconds
    : Object.keys(exam.questions).length * 90; // 1.5 phút / câu fallback.
}

/**
 * Hook chính cho màn ExamListPage.
 * - Theo dõi activeTab.
 * - Quản lý tạo/xoá/persist local session.
 */
export function useCustomExamFlow(): UseCustomExamFlowResult {
  const createMutation = useCreateCustomExam();
  const deleteMutation = useDeleteCustomExam();

  const [state, setState] = React.useState<UseCustomExamFlowState>({
    status: 'idle',
    error: null,
  });
  const [localExam, setLocalExam] = React.useState<LocalCustomExam | null>(null);

  const refreshFromStorage = React.useCallback((tab: ExamTab) => {
    const category = toApiCategory(tab);
    const value = readLocalExam(category);
    setLocalExam(value);
  }, []);

  const persistSession = React.useCallback(async (local: LocalCustomExam) => {
    await setItem(storageKey(local.category), local);
    setLocalExam(local);
  }, []);

  const clearLocalExam = React.useCallback(async (tab: ExamTab) => {
    const category = toApiCategory(tab);
    await removeItem(storageKey(category));
    setLocalExam(prev => (prev?.category === category ? null : prev));
  }, []);

  /**
   * Tạo đề mới cho `tab` - clear local cũ nếu có rồi gọi API.
   * Trả về local nếu thành công, null nếu lỗi.
   */
  const createExam = React.useCallback(
    async (tab: ExamTab, name?: string): Promise<LocalCustomExam | null> => {
      setState({ status: 'creating', error: null });
      const category = toApiCategory(tab);

      // Auto-generate name if not provided
      const examName = name?.trim() || (() => {
        const number = getNextExamNumber(category);
        const categoryLabel = category === 'CO_SO' ? 'Cơ sở' : 'Chuyên môn';
        return `Đề tự luyện ${categoryLabel} #${number}`;
      })();

      // Bước 1: dọn local cũ + BE (nếu có) để tránh 409 conflict.
      try {
        await removeItem(storageKey(category));
        await deleteMutation.mutateAsync(category).catch(() => undefined);
      }
      catch (err) {
        examLog.warn('flow', 'pre-create cleanup failed', {
          message: err instanceof Error ? err.message : 'unknown',
        });
      }

      // Bước 2: gọi API tạo mới.
      try {
        const exam = await createMutation.mutateAsync({ category, name: examName });
        const now = Date.now();
        const local: LocalCustomExam = {
          exam,
          category,
          startedAt: now,
          timeLeft: totalDurationSeconds(exam),
          lastQuestionIndex: 0,
          userAnswers: Object.keys(exam.questions).map((qid) => {
            return { questionId: qid, chosenOption: '' };
          }),
          createdLang: getLanguage() ?? undefined,
        };
        await persistSession(local);
        await incrementExamCounter(category);
        setState({ status: 'idle', error: null });
        return local;
      }
      catch (err) {
        const examErr = toExamError(err);
        examLog.warn('flow', 'create exam failed', { code: examErr.code, message: examErr.message });
        setState({ status: 'idle', error: examErr.message });
        return null;
      }
    },
    [createMutation, deleteMutation, persistSession],
  );

  /**
   * Đảm bảo có exam cho `tab`. Trả về:
   * - { kind: 'resume', ... }: local đã tồn tại.
   * - { kind: 'created', ... }: vừa tạo mới.
   * - { kind: 'conflict', currentTab }: local của tab khác đang tồn tại.
   * - null: lỗi (state.error sẽ được set).
   */
  const ensureExamForTab = React.useCallback(
    async (tab: ExamTab) => {
      const category = toApiCategory(tab);
      const existing = readLocalExam(category);
      if (existing) {
        setLocalExam(existing);
        const resume: { kind: 'resume'; exam: Exam; local: LocalCustomExam } = {
          kind: 'resume',
          exam: existing.exam,
          local: existing,
        };
        return resume;
      }

      // Check conflict: local của tab khác đang tồn tại.
      const otherCategory: ExamCategoryValue = category === 'CO_SO' ? 'CHUYEN_MON' : 'CO_SO';
      const otherLocal = readLocalExam(otherCategory);
      if (otherLocal) {
        const conflict: { kind: 'conflict'; currentTab: ExamTab } = {
          kind: 'conflict',
          currentTab: category === 'CO_SO' ? 'chuyen-mon' : 'co-so',
        };
        return conflict;
      }

      // Tạo mới.
      const created = await createExam(tab);
      if (!created)
        return null;
      const createdResult: { kind: 'created'; exam: Exam; local: LocalCustomExam } = {
        kind: 'created',
        exam: created.exam,
        local: created,
      };
      return createdResult;
    },
    [createExam],
  );

  return {
    state,
    localExam,
    ensureExamForTab,
    createExam,
    persistSession,
    clearLocalExam,
    refreshFromStorage,
  };
}

/**
 * Helper: lấy mảng câu hỏi theo thứ tự từ 1 exam (dùng cho QuizScreen).
 * - Ưu tiên `question.order` (1-based) mà BE trả về - khớp với `questionOrder`
 *   BE lưu trong DB để chấm điểm.
 * - Fallback: sort theo id ổn định khi thiếu `order` (vd. schema cũ).
 */
export function examToQuestions(exam: Exam): ExamQuestion[] {
  const list: ExamQuestion[] = Object.values(exam.questions);
  const hasOrder = list.some(q => typeof q.order === 'number');
  if (hasOrder) {
    return [...list].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }
  return [...list].sort((a, b) => (a.id > b.id ? 1 : -1));
}
