// React Query layer cho essay module.
// - Query keys tập trung tại `essayQueryKeys` để cache invalidation.
// - Hooks chỉ gọi essayApi, mapping DTO → domain + invalidate cache.
// - UI chỉ gọi hook ở đây, không gọi thẳng API.

import type {
  CreateEssayDto,
  Essay,
  EssayCategoriesResult,
  GetEssaysQueryDto,
  UpdateEssayDto,
} from './types';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { essayApi } from './api';
import { essayLog } from './logger';

// Centralised query keys để dễ invalidate cache theo prefix.
export const essayQueryKeys = {
  all: ['essays'] as const,
  list: (query?: GetEssaysQueryDto) => [...essayQueryKeys.all, 'list', query ?? {}] as const,
  categories: () => [...essayQueryKeys.all, 'categories'] as const,
  detail: (id: string) => [...essayQueryKeys.all, 'detail', id] as const,
};

const DEFAULT_STALE_MS = 60_000;

export type UseEssaysOptions = {
  enabled?: boolean;
};

export function useEssays(query?: GetEssaysQueryDto, options: UseEssaysOptions = {}) {
  const { enabled = true } = options;
  return useQuery<Essay[], Error>({
    queryKey: essayQueryKeys.list(query),
    queryFn: ({ signal }) => essayApi.getAll(query, { signal }),
    enabled,
    staleTime: DEFAULT_STALE_MS,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
  });
}

export function useEssayCategories(options: UseEssaysOptions = {}) {
  const { enabled = true } = options;
  return useQuery<EssayCategoriesResult, Error>({
    queryKey: essayQueryKeys.categories(),
    queryFn: ({ signal }) => essayApi.getCategories({ signal }),
    enabled,
    staleTime: DEFAULT_STALE_MS * 5, // categories ít đổi - cache lâu hơn.
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
  });
}

export function useEssayDetail(id: string, options: UseEssaysOptions = {}) {
  const { enabled = true } = options;
  return useQuery<Essay, Error>({
    queryKey: essayQueryKeys.detail(id),
    queryFn: ({ signal }) => essayApi.getById(id, { signal }),
    enabled: enabled && id.length > 0,
    staleTime: DEFAULT_STALE_MS,
  });
}

export function useCreateEssay() {
  const queryClient = useQueryClient();
  return useMutation<Essay, Error, CreateEssayDto>({
    mutationFn: input => essayApi.create(input),
    onSuccess: (essay) => {
      essayLog.debug('query', 'create essay success', { id: essay.id });
      invalidateEssayCaches(queryClient);
    },
    onError: (error) => {
      essayLog.warn('query', 'create essay error', {
        message: error.message,
        name: error.name,
      });
    },
  });
}

export type UpdateEssayInput = {
  id: string;
  dto: UpdateEssayDto;
};

export function useUpdateEssay() {
  const queryClient = useQueryClient();
  return useMutation<Essay, Error, UpdateEssayInput>({
    mutationFn: ({ id, dto }) => essayApi.update(id, dto),
    onSuccess: (essay) => {
      essayLog.debug('query', 'update essay success', { id: essay.id });
      invalidateEssayCaches(queryClient, essay.id);
    },
    onError: (error) => {
      essayLog.warn('query', 'update essay error', {
        message: error.message,
        name: error.name,
      });
    },
  });
}

export function useDeleteEssay() {
  const queryClient = useQueryClient();
  return useMutation<{ message: string }, Error, string>({
    mutationFn: id => essayApi.remove(id),
    onSuccess: (_, id) => {
      essayLog.debug('query', 'delete essay success', { id });
      invalidateEssayCaches(queryClient, id);
    },
    onError: (error) => {
      essayLog.warn('query', 'delete essay error', {
        message: error.message,
        name: error.name,
      });
    },
  });
}

// Helper cho callers muốn chủ động refresh cache (vd: pull-to-refresh).
function invalidateEssayCaches(queryClient: ReturnType<typeof useQueryClient>, detailId?: string) {
  queryClient.invalidateQueries({ queryKey: essayQueryKeys.all });
  if (detailId) {
    queryClient.removeQueries({ queryKey: essayQueryKeys.detail(detailId) });
  }
}
