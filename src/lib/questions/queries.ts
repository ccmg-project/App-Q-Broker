// React Query layer cho questions module.
// - Query keys tập trung tại `questionQueryKeys` để cache invalidation.
// - Hooks chỉ gọi questionApi, mapping DTO → domain.
// - UI chỉ gọi hook ở đây, không gọi thẳng API.

import type { QueryPracticeQuestionDto, Question } from './types';

import { useQuery } from '@tanstack/react-query';

import { questionApi } from './api';

export const questionQueryKeys = {
  all: ['questions'] as const,
  // Danh sách câu hỏi luyện tập random theo chuyên đề (cho màn Luyện tập).
  practiceByTopicNumber: (query?: QueryPracticeQuestionDto) =>
    [...questionQueryKeys.all, 'practice', 'by-topic-number', query ?? {}] as const,
  // Chi tiết một câu hỏi - cache theo id + lang để tránh trả về bản dịch sai ngôn ngữ.
  detail: (id: string, lang?: string) =>
    [...questionQueryKeys.all, 'detail', id, lang ?? 'default'] as const,
};

const DEFAULT_STALE_MS = 60_000;

export function usePracticeQuestionsByTopicNumber(
  query: QueryPracticeQuestionDto,
  options: { enabled?: boolean } = {},
) {
  const { enabled = true } = options;
  return useQuery<Question[], Error>({
    queryKey: questionQueryKeys.practiceByTopicNumber(query),
    queryFn: ({ signal }) => questionApi.getPracticeByTopicNumber(query, { signal }),
    enabled: enabled && Number.isInteger(query.topicNumber) && query.topicNumber > 0,
    staleTime: DEFAULT_STALE_MS,
    // Câu hỏi ngẫu nhiên thay đổi theo lượt luyện tập - không cache ngay cả khi remount.
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
  });
}

/**
 * Hook lấy chi tiết câu hỏi theo id.
 * `lang` mặc định 'vi' - tương thích với `I18nManager` của app.
 */
export function useQuestionById(id: string, lang: string = 'vi', options: { enabled?: boolean } = {}) {
  const { enabled = true } = options;
  return useQuery<Question, Error>({
    queryKey: questionQueryKeys.detail(id, lang),
    queryFn: ({ signal }) => questionApi.getById(id, lang, { signal }),
    enabled: enabled && id.length > 0,
    staleTime: DEFAULT_STALE_MS,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}
