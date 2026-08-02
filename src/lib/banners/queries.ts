// React Query layer cho banner module.
// - Query keys tập trung tại `bannerQueryKeys` để cache invalidation.
// - Hooks chỉ gọi bannerApi, mapping DTO → domain + invalidate cache.
// - UI chỉ gọi hook ở đây, không gọi thẳng API.

import type { BannerImageFile } from './api';

import type {
  Banner,
  CheckDuplicateBannerDto,
  CheckDuplicateBannerResult,
  CreateBannerDto,
  QueryActiveBannerDto,
  QueryBannerDto,
  UpdateBannerDto,
} from './types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { bannerApi } from './api';
import { bannerLog } from './logger';

// Centralised query keys để dễ invalidate cache theo prefix.
export const bannerQueryKeys = {
  all: ['banners'] as const,
  // Banner đang hiển thị cho client (không phân trang, không yêu cầu auth).
  active: (query?: QueryActiveBannerDto) => [...bannerQueryKeys.all, 'active', query ?? {}] as const,
  // Banner cho màn quản trị.
  admin: (query?: QueryBannerDto) => [...bannerQueryKeys.all, 'admin', query ?? {}] as const,
  detail: (id: string) => [...bannerQueryKeys.all, 'detail', id] as const,
};

const DEFAULT_STALE_MS = 60_000;

export function useActiveBanners(query?: QueryActiveBannerDto, options: { enabled?: boolean } = {}) {
  const { enabled = true } = options;
  return useQuery<Banner[], Error>({
    queryKey: bannerQueryKeys.active(query),
    queryFn: ({ signal }) => bannerApi.getActive(query, { signal }),
    enabled,
    staleTime: DEFAULT_STALE_MS,
    // Banner thường ít thay đổi - tránh refetch dồn dập khi remount.
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
  });
}

export function useAdminBanners(query?: QueryBannerDto, options: { enabled?: boolean } = {}) {
  const { enabled = true } = options;
  return useQuery<Banner[], Error>({
    queryKey: bannerQueryKeys.admin(query),
    queryFn: ({ signal }) => bannerApi.getAll(query, { signal }),
    enabled,
    staleTime: DEFAULT_STALE_MS,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
  });
}

export function useBannerDetail(id: string, options: { enabled?: boolean } = {}) {
  const { enabled = true } = options;
  return useQuery<Banner, Error>({
    queryKey: bannerQueryKeys.detail(id),
    queryFn: ({ signal }) => bannerApi.getById(id, { signal }),
    enabled: enabled && id.length > 0,
    staleTime: DEFAULT_STALE_MS,
  });
}

export type UseCheckDuplicateBannerOptions = {
  enabled?: boolean;
};

/**
 * Hook check duplicate tiêu đề banner.
 * Không dùng useQuery thường vì cần trigger theo input thay vì mount.
 * Caller điều khiển `enabled` và truyền `title` qua options.
 */
export function useCheckDuplicateBanner(
  input: CheckDuplicateBannerDto,
  options: UseCheckDuplicateBannerOptions = {},
) {
  const { enabled = true } = options;
  const trimmedTitle = input.title.trim();
  return useQuery<CheckDuplicateBannerResult, Error>({
    queryKey: [...bannerQueryKeys.all, 'check-duplicate', trimmedTitle, input.excludeId ?? null],
    queryFn: ({ signal }) =>
      bannerApi.checkDuplicate(
        { title: trimmedTitle, excludeId: input.excludeId },
        { signal },
      ),
    enabled: enabled && trimmedTitle.length > 0,
    // Tránh spam request khi user gõ liên tục.
    staleTime: 30_000,
  });
}

export type CreateBannerInput = {
  dto: CreateBannerDto;
  file: BannerImageFile;
};

export function useCreateBanner() {
  const queryClient = useQueryClient();
  return useMutation<Banner, Error, CreateBannerInput>({
    mutationFn: ({ dto, file }) => bannerApi.create(dto, file),
    onSuccess: (banner) => {
      bannerLog.debug('query', 'create banner success', { id: banner.id });
      invalidateBannerCaches(queryClient);
    },
    onError: (error) => {
      bannerLog.warn('query', 'create banner error', {
        message: error.message,
        name: error.name,
      });
    },
  });
}

export type UpdateBannerInput = {
  id: string;
  dto: UpdateBannerDto;
  file?: BannerImageFile;
};

export function useUpdateBanner() {
  const queryClient = useQueryClient();
  return useMutation<Banner, Error, UpdateBannerInput>({
    mutationFn: ({ id, dto, file }) => bannerApi.update(id, { input: dto, file }),
    onSuccess: (banner) => {
      bannerLog.debug('query', 'update banner success', { id: banner.id });
      invalidateBannerCaches(queryClient, banner.id);
    },
    onError: (error) => {
      bannerLog.warn('query', 'update banner error', {
        message: error.message,
        name: error.name,
      });
    },
  });
}

export function useDeleteBanner() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: id => bannerApi.remove(id),
    onSuccess: (_, id) => {
      bannerLog.debug('query', 'delete banner success', { id });
      invalidateBannerCaches(queryClient, id);
    },
    onError: (error) => {
      bannerLog.warn('query', 'delete banner error', {
        message: error.message,
        name: error.name,
      });
    },
  });
}

// Helper cho callers muốn chủ động refresh cache (vd: pull-to-refresh).
function invalidateBannerCaches(queryClient: ReturnType<typeof useQueryClient>, detailId?: string) {
  queryClient.invalidateQueries({ queryKey: bannerQueryKeys.all });
  if (detailId) {
    queryClient.removeQueries({ queryKey: bannerQueryKeys.detail(detailId) });
  }
}
