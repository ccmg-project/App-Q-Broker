import type { ExamHistory, ExamResult, ExamStatistics } from '../types';
import type {
  BeExamHistoryItem,
  BeExamStatistics,
  BeHistoryDetail,
} from './types';

import { createQuery } from 'react-query-kit';

import { request } from '@/lib/api';
import { mapExamHistory, mapExamResult } from './mappers';

/** `GET /v1/users/me/exam-history` — toàn bộ lịch sử thi của người dùng. */
export const useMyExamHistory = createQuery<ExamHistory[], void, Error>({
  queryKey: ['exam-history'],
  fetcher: async () => {
    const histories = await request<BeExamHistoryItem[]>({
      url: '/v1/users/me/exam-history',
      method: 'GET',
    });
    return histories.map(mapExamHistory);
  },
});

/** `GET /v1/exams/:examId/history` — lịch sử thi của riêng một bộ đề. */
export const useExamHistory = createQuery<
  ExamHistory[],
  { examId: string },
  Error
>({
  queryKey: ['exam-history-by-exam'],
  fetcher: async ({ examId }) => {
    const histories = await request<BeExamHistoryItem[]>({
      url: `/v1/exams/${examId}/history`,
      method: 'GET',
    });
    return histories.map(mapExamHistory);
  },
});

/**
 * `GET /v1/exams/history/:id` — chi tiết một lượt thi kèm snapshot từng câu,
 * dùng cho cả màn Kết quả và màn Xem lại.
 */
export const useExamResult = createQuery<
  ExamResult,
  { historyId: string },
  Error
>({
  queryKey: ['exam-result'],
  fetcher: async ({ historyId }) => {
    const detail = await request<BeHistoryDetail>({
      url: `/v1/exams/history/${historyId}`,
      method: 'GET',
    });
    return mapExamResult(detail);
  },
});

/**
 * `GET /v1/exams/statistics` — thống kê tổng của người dùng.
 * Lưu ý: BE trả số liệu trên toàn bộ lượt thi, không tách theo danh mục.
 */
export const useExamStatistics = createQuery<ExamStatistics, void, Error>({
  queryKey: ['exam-statistics'],
  fetcher: () =>
    request<BeExamStatistics>({
      url: '/v1/exams/statistics',
      method: 'GET',
    }),
});
