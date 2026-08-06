// React Query layer cho topics module.
// - Query keys tập trung tại `topicQueryKeys` để cache invalidation.
// - Hooks chỉ gọi topicApi, mapping DTO → domain.
// - UI chỉ gọi hook ở đây, không gọi thẳng API.

import type { QueryTopicDto, Topic, TopicListResult } from './types';

import { useQuery } from '@tanstack/react-query';
import { topicApi } from './api';

export const topicQueryKeys = {
  all: ['topics'] as const,
  list: (query?: QueryTopicDto) => [...topicQueryKeys.all, 'list', query ?? {}] as const,
  detail: (id: string) => [...topicQueryKeys.all, 'detail', id] as const,
};

const DEFAULT_STALE_MS = 60_000;

export function useTopics(query?: QueryTopicDto, options: { enabled?: boolean } = {}) {
  const { enabled = true } = options;
  return useQuery<TopicListResult, Error>({
    queryKey: topicQueryKeys.list(query),
    queryFn: ({ signal }) => topicApi.getAll(query, { signal }),
    enabled,
    staleTime: DEFAULT_STALE_MS,
    // Danh sách chuyên đề ít thay đổi - tránh refetch dồn dập khi remount.
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
  });
}

export function useTopic(id: string, options: { enabled?: boolean } = {}) {
  const { enabled = true } = options;
  return useQuery<Topic, Error>({
    queryKey: topicQueryKeys.detail(id),
    queryFn: ({ signal }) => topicApi.getById(id, { signal }),
    enabled: enabled && id.length > 0,
    staleTime: DEFAULT_STALE_MS,
  });
}
