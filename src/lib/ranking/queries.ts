// React Query layer cho ranking module.
// - Query keys tập trung tại `rankingQueryKeys` để cache invalidation.
// - Hooks chỉ gọi rankingApi, mapping DTO → domain + invalidate cache.
// - UI chỉ gọi hook ở đây, không gọi thẳng API.

import type {
  LeaderboardEntry,
  LearningStreakOverview,
  ProfileOverview,
  TransactionListResult,
  TransactionQueryDto,
} from './types';

import { useQuery, useQueryClient } from '@tanstack/react-query';

import * as React from 'react';
import { authStore } from '@/lib/auth';
import { rankingApi } from './api';
import { rankingLog } from './logger';

// Centralised query keys để dễ invalidate cache theo prefix.
export const rankingQueryKeys = {
  all: ['ranking'] as const,
  // Profile của user hiện tại
  me: () => [...rankingQueryKeys.all, 'me'] as const,
  // Learning streak của user hiện tại
  myLearningStreak: () => [...rankingQueryKeys.all, 'my-learning-streak'] as const,
  // Leaderboard
  leaderboard: () => [...rankingQueryKeys.all, 'leaderboard'] as const,
  // Transactions của user hiện tại
  transactions: (query?: TransactionQueryDto) =>
    [...rankingQueryKeys.all, 'transactions', query ?? {}] as const,
};

const DEFAULT_STALE_MS = 30_000; // Ranking data thường ít thay đổi, cache 30s
const LEADERBOARD_STALE_MS = 60_000; // Leaderboard ít thay đổi hơn

// Hook để lấy profile overview của user hiện tại
export function useMyRankingProfile(options: { enabled?: boolean } = {}) {
  const { enabled = true } = options;
  const hasToken = Boolean(authStore.use.accessToken());

  const query = useQuery<ProfileOverview, Error>({
    queryKey: rankingQueryKeys.me(),
    queryFn: ({ signal }) => rankingApi.getMe({ signal }),
    enabled: enabled && hasToken,
    staleTime: DEFAULT_STALE_MS,
    // Chỉ refetch khi thật sự cần - tránh loop khi component remount.
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
    // Retry 2 lần với exponential backoff
    retry: 2,
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 10000),
  });

  return query;
}

// Hook để lấy learning streak của user hiện tại
export function useMyLearningStreak(options: { enabled?: boolean } = {}) {
  const { enabled = true } = options;
  const hasToken = Boolean(authStore.use.accessToken());

  const query = useQuery<LearningStreakOverview, Error>({
    queryKey: rankingQueryKeys.myLearningStreak(),
    queryFn: ({ signal }) => rankingApi.getMyLearningStreak({ signal }),
    enabled: enabled && hasToken,
    staleTime: DEFAULT_STALE_MS,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
    retry: 2,
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 10000),
  });

  return query;
}

// Hook để lấy leaderboard top 100
export function useLeaderboard(options: { enabled?: boolean } = {}) {
  const { enabled = true } = options;

  const query = useQuery<LeaderboardEntry[], Error>({
    queryKey: rankingQueryKeys.leaderboard(),
    queryFn: ({ signal }) => rankingApi.getLeaderboard({ signal }),
    enabled,
    staleTime: LEADERBOARD_STALE_MS,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
    retry: 2,
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 10000),
  });

  return query;
}

// Hook để lấy danh sách transactions của user hiện tại
export function useMyTransactions(
  query?: TransactionQueryDto,
  options: { enabled?: boolean } = {},
) {
  const { enabled = true } = options;
  const hasToken = Boolean(authStore.use.accessToken());

  const queryClient = useQueryClient();
  const baseQuery = useQuery<TransactionListResult, Error>({
    queryKey: rankingQueryKeys.transactions(query),
    queryFn: ({ signal }) => rankingApi.getTransactions(query, { signal }),
    enabled: enabled && hasToken,
    staleTime: 10_000, // Transactions có thể thay đổi thường xuyên hơn
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
    retry: 2,
    retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 10000),
  });

  // Refetch function để load thêm trang
  const fetchNextPage = React.useCallback(() => {
    if (!baseQuery.data?.meta || !query) {
      return;
    }
    const { page, totalPages } = baseQuery.data.meta;
    if (page < totalPages) {
      const nextQuery = { ...query, page: page + 1 };
      queryClient.fetchQuery({
        queryKey: rankingQueryKeys.transactions(nextQuery),
        queryFn: ({ signal }) => rankingApi.getTransactions(nextQuery, { signal }),
        staleTime: 10_000,
      });
    }
  }, [baseQuery.data, query, queryClient]);

  return {
    ...baseQuery,
    fetchNextPage,
    hasNextPage:
      baseQuery.data?.meta
        ? baseQuery.data.meta.page < baseQuery.data.meta.totalPages
        : false,
  };
}

// Hook để refresh ranking profile (gọi khi user vừa earn points)
export function useRefreshMyRankingProfile() {
  const queryClient = useQueryClient();

  return React.useCallback(() => {
    rankingLog.debug('query', 'refresh ranking profile');
    queryClient.invalidateQueries({ queryKey: rankingQueryKeys.me() });
    queryClient.invalidateQueries({ queryKey: rankingQueryKeys.myLearningStreak() });
    queryClient.invalidateQueries({ queryKey: rankingQueryKeys.leaderboard() });
    queryClient.invalidateQueries({ queryKey: rankingQueryKeys.transactions() });
  }, [queryClient]);
}

// Hook để refresh leaderboard
export function useRefreshLeaderboard() {
  const queryClient = useQueryClient();

  return React.useCallback(() => {
    rankingLog.debug('query', 'refresh leaderboard');
    queryClient.invalidateQueries({ queryKey: rankingQueryKeys.leaderboard() });
  }, [queryClient]);
}

// Hook để refresh transactions
export function useRefreshMyTransactions() {
  const queryClient = useQueryClient();

  return React.useCallback(() => {
    rankingLog.debug('query', 'refresh transactions');
    queryClient.invalidateQueries({ queryKey: rankingQueryKeys.transactions() });
  }, [queryClient]);
}
