// Hook: kết hợp stats + list từ backend, dedupe và trả về view-model cho UI.
// - Dùng React Query đã wrap sẵn ở `@/lib/exams` để tận dụng cache.
// - Tính stats trên client từ list (vì list đã đầy đủ để tính average/pass-rate).

import type { ExamHistoryCardItem } from '../types';
import type { ExamHistoryStatistics } from '@/lib/exams';

import * as React from 'react';
import {
  useExamHistory,
  useExamHistoryStatistics,
} from '@/lib/exams';

import {
  computeHistoryStats,
  EMPTY_HISTORY_STATS,
  toHistoryCard,
  toHistoryStats,
} from '../types';

export type UseHistoryListResult = {
  /** Danh sách card items đã map domain → view-model. */
  items: ExamHistoryCardItem[];
  /** Stats tổng hợp - ưu tiên BE, fallback tính từ list. */
  stats: HistoryStatsResolved;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
};

export type HistoryStatsResolved = {
  totalAttempts: number;
  averageScore: number;
  passRate: number;
};

/**
 * Khi BE trả totalExams=0 nhưng client vẫn có list → ưu tiên list để UI hiển thị
 * đúng số liệu (BE có thể cache stats cũ trong khi list đã được invalidate).
 */
function resolveStats(
  beStats: ExamHistoryStatistics | undefined,
  items: ReadonlyArray<ExamHistoryCardItem>,
): HistoryStatsResolved {
  if (!beStats || beStats.totalExams === 0) {
    if (items.length === 0)
      return EMPTY_HISTORY_STATS;
    return computeHistoryStats(items);
  }
  return toHistoryStats(beStats);
}

export function useHistoryList(): UseHistoryListResult {
  const historyQuery = useExamHistory();
  const statsQuery = useExamHistoryStatistics();

  const items = React.useMemo(() => {
    if (!historyQuery.data)
      return [];
    return historyQuery.data.map(toHistoryCard);
  }, [historyQuery.data]);

  const stats = React.useMemo(
    () => resolveStats(statsQuery.data, items),
    [statsQuery.data, items],
  );

  const refetch = React.useCallback(() => {
    historyQuery.refetch();
    statsQuery.refetch();
  }, [historyQuery, statsQuery]);

  return {
    items,
    stats,
    isLoading: historyQuery.isLoading || statsQuery.isLoading,
    isError: Boolean(historyQuery.error) || Boolean(statsQuery.error),
    refetch,
  };
}
