// React Query layer cho exam module.
// - Query keys tập trung tại `examQueryKeys` để cache invalidation.
// - Hooks chỉ gọi examApi, mapping DTO → domain + invalidate cache.
// - UI chỉ gọi hook ở đây, không gọi thẳng API.

import type {
  Exam,
  ExamCategoryValue,
  ExamHistory,
  ExamHistoryDetailData,
  ExamHistoryStatistics,
  ExamListItem,
  ExamResult,
  ExamSubmission,
} from './types';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { authStore } from '@/lib/auth';
import { examApi } from './api';
import { examLog } from './logger';

export const examQueryKeys = {
  all: ['exams'] as const,
  list: (courseId?: string) => [...examQueryKeys.all, 'list', courseId ?? 'default'] as const,
  detail: (id: string) => [...examQueryKeys.all, 'detail', id] as const,
  statistics: () => [...examQueryKeys.all, 'statistics'] as const,
  history: () => [...examQueryKeys.all, 'history'] as const,
  historyByExam: (examId: string) => [...examQueryKeys.all, 'history', 'by-exam', examId] as const,
  historyDetail: (historyId: string) => [...examQueryKeys.all, 'history', 'detail', historyId] as const,
  completedIds: () => [...examQueryKeys.all, 'completed-ids'] as const,
  customExam: (category: ExamCategoryValue) => [...examQueryKeys.all, 'custom', category] as const,
};

const DEFAULT_STALE_MS = 60_000;
const SHORT_STALE_MS = 30_000;

type UseExamsOptions = { enabled?: boolean };

/** Lấy danh sách đề thi có sẵn. */
export function useExamsList(courseId?: string, options: UseExamsOptions = {}) {
  const { enabled = true } = options;
  const hasToken = Boolean(authStore.use.accessToken());
  return useQuery<ExamListItem[], Error>({
    queryKey: examQueryKeys.list(courseId),
    queryFn: ({ signal }) => examApi.getList({ courseId, config: { signal } }),
    enabled: enabled && hasToken,
    staleTime: DEFAULT_STALE_MS,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
  });
}

/** Lấy chi tiết 1 đề thi (kèm câu hỏi). */
export function useExamDetail(id: string, courseId: string, options: UseExamsOptions = {}) {
  const { enabled = true } = options;
  const hasToken = Boolean(authStore.use.accessToken());
  return useQuery<Exam | null, Error>({
    queryKey: examQueryKeys.detail(id),
    queryFn: ({ signal }) => examApi.getDetail(id, { courseId, config: { signal } }),
    enabled: enabled && hasToken && id.length > 0,
    staleTime: DEFAULT_STALE_MS,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}

/** Thống kê kết quả thi của user hiện tại. */
export function useExamHistoryStatistics(options: UseExamsOptions = {}) {
  const { enabled = true } = options;
  const hasToken = Boolean(authStore.use.accessToken());
  return useQuery<ExamHistoryStatistics, Error>({
    queryKey: examQueryKeys.statistics(),
    queryFn: ({ signal }) => examApi.getHistoryStatistics({ signal }),
    enabled: enabled && hasToken,
    staleTime: SHORT_STALE_MS,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}

/** Lịch sử thi gần đây của user. */
export function useExamHistory(options: UseExamsOptions = {}) {
  const { enabled = true } = options;
  const hasToken = Boolean(authStore.use.accessToken());
  return useQuery<ExamHistory[], Error>({
    queryKey: examQueryKeys.history(),
    queryFn: ({ signal }) => examApi.getHistoryList({ signal }),
    enabled: enabled && hasToken,
    staleTime: SHORT_STALE_MS,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}

/** Lịch sử thi của 1 đề cụ thể. */
export function useExamHistoryByExam(examId: string, options: UseExamsOptions = {}) {
  const { enabled = true } = options;
  const hasToken = Boolean(authStore.use.accessToken());
  return useQuery<unknown[], Error>({
    queryKey: examQueryKeys.historyByExam(examId),
    queryFn: ({ signal }) => examApi.getHistoryByExam(examId, { signal }),
    enabled: enabled && hasToken && examId.length > 0,
    staleTime: DEFAULT_STALE_MS,
  });
}

/** Chi tiết lần thi cụ thể. */
export function useExamHistoryDetail(historyId: string, options: UseExamsOptions = {}) {
  const { enabled = true } = options;
  const hasToken = Boolean(authStore.use.accessToken());
  return useQuery<ExamHistoryDetailData | null, Error>({
    queryKey: examQueryKeys.historyDetail(historyId),
    queryFn: ({ signal }) => examApi.getHistoryDetail(historyId, { signal }),
    enabled: enabled && hasToken && historyId.length > 0,
    staleTime: DEFAULT_STALE_MS,
  });
}

/** Tập ID đề đã hoàn thành. */
export function useCompletedExamIds(options: UseExamsOptions = {}) {
  const { enabled = true } = options;
  const hasToken = Boolean(authStore.use.accessToken());
  return useQuery<Set<string>, Error>({
    queryKey: examQueryKeys.completedIds(),
    queryFn: ({ signal }) => examApi.getCompletedExamIds({ signal }),
    enabled: enabled && hasToken,
    staleTime: SHORT_STALE_MS,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}

/**
 * Helper: biến một đề thi tùy ý thành đề có `questions` ở dạng mảng.
 * Tiện cho UI render nhanh mà không cần tự map lại từng lần.
 */
export function toQuestionArray(exam: Exam | null | undefined) {
  if (!exam)
    return [];
  const list = Object.values(exam.questions);
  return list.length > 0 && list[0].displayOrder
    ? [...list].sort((a, b) => (a.id > b.id ? 1 : -1))
    : list;
}

export type SubmitExamInput = {
  payload: ExamSubmission;
  userId: string;
  courseId: string;
};

/** Mutation: nộp bài thi và cache kết quả. */
export function useSubmitExam() {
  const queryClient = useQueryClient();
  return useMutation<ExamResult, Error, SubmitExamInput>({
    mutationFn: ({ payload, userId, courseId }) =>
      examApi.submit(payload, { userId, courseId }),
    onSuccess: (result) => {
      examLog.debug('query', 'submit exam success', { id: result.examId, historyId: result.historyId });
      // Refresh stats + history + completed-ids vì kết quả mới xuất hiện.
      queryClient.invalidateQueries({ queryKey: examQueryKeys.statistics() });
      queryClient.invalidateQueries({ queryKey: examQueryKeys.history() });
      queryClient.invalidateQueries({ queryKey: examQueryKeys.completedIds() });
      // Cache lại kết quả mới nhất để màn Result dùng luôn.
      if (result.historyId) {
        queryClient.setQueryData(examQueryKeys.historyDetail(result.historyId), result);
      }
    },
    onError: (err) => {
      examLog.warn('query', 'submit exam error', {
        message: err.message,
        name: err.name,
      });
    },
  });
}

export type SubmitCustomExamInput = {
  payload: Record<string, unknown>;
  category: ExamCategoryValue;
  lang?: string;
};

/** Mutation: nộp bài thi tự luyện. */
export function useSubmitCustomExam() {
  const queryClient = useQueryClient();
  return useMutation<ExamResult, Error, SubmitCustomExamInput>({
    mutationFn: ({ payload, lang }) => examApi.submitCustomExam(payload, lang ? { lang } : undefined),
    onSuccess: (result) => {
      examLog.debug('query', 'submit custom exam success', { historyId: result.historyId });
      queryClient.invalidateQueries({ queryKey: examQueryKeys.statistics() });
      queryClient.invalidateQueries({ queryKey: examQueryKeys.history() });
      queryClient.invalidateQueries({ queryKey: examQueryKeys.completedIds() });
    },
    onError: (err) => {
      examLog.warn('query', 'submit custom exam error', {
        message: err.message,
        name: err.name,
      });
    },
  });
}

/** Mutation: tạo đề thi tự luyện. */
export function useCreateCustomExam() {
  return useMutation<Exam, Error, { category: ExamCategoryValue; name?: string }>({
    mutationFn: ({ category, name }) => examApi.createCustomExam({ category, name }),
    onError: (err) => {
      examLog.warn('query', 'create custom exam error', { message: err.message });
    },
  });
}

/** Mutation: hủy đề thi tự luyện đang làm dở. */
export function useDeleteCustomExam() {
  return useMutation<unknown, Error, ExamCategoryValue | undefined>({
    mutationFn: category => (
      examApi.deleteCustomExam({ category })
    ),
    onError: (err) => {
      examLog.warn('query', 'delete custom exam error', { message: err.message });
    },
  });
}

/** Hook tiện ích: buộc refresh danh sách + thống kê + history. */
export function useRefreshExams() {
  const queryClient = useQueryClient();
  return () => {
    examLog.debug('query', 'refresh exams');
    queryClient.invalidateQueries({ queryKey: examQueryKeys.all });
  };
}
