import type { Exam, ExamCategory } from '../types';
import type { BeExam } from './types';

import * as React from 'react';
import { createQuery } from 'react-query-kit';

import { request } from '@/lib/api';
import { mapExam, mapExams, toBeCategory } from './mappers';
import { useMyExamHistory } from './use-exam-history';

type ExamsVariables = { category: ExamCategory };

/** `GET /v1/categories/:category/exams` — danh sách bộ đề theo danh mục. */
export const useExams = createQuery<Exam[], ExamsVariables, Error>({
  queryKey: ['exams'],
  fetcher: async ({ category }) => {
    const exams = await request<BeExam[]>({
      url: `/v1/categories/${toBeCategory(category)}/exams`,
      method: 'GET',
    });
    return mapExams(exams);
  },
});

type ExamVariables = ExamsVariables & { examId: string };

/** `GET /v1/categories/:category/exams/:examId` — chi tiết một bộ đề. */
export const useExam = createQuery<Exam, ExamVariables, Error>({
  queryKey: ['exam'],
  fetcher: async ({ category, examId }) => {
    const exam = await request<BeExam>({
      url: `/v1/categories/${toBeCategory(category)}/exams/${examId}`,
      method: 'GET',
    });
    return mapExam(exam, 0);
  },
});

/**
 * Danh sách bộ đề kèm trạng thái "đã làm / chưa làm".
 *
 * BE không lưu trạng thái này ở cấp bộ đề nên phải ghép với lịch sử thi của
 * người dùng; gộp sẵn ở đây để các màn hình không phải tự nối hai query.
 */
export function useExamList(category: ExamCategory) {
  const examsQuery = useExams({ variables: { category } });
  const historyQuery = useMyExamHistory();

  const exams = React.useMemo(() => {
    if (!examsQuery.data) {
      return [];
    }
    const completedExamIds = new Set(
      (historyQuery.data ?? []).map(item => item.examId),
    );
    return examsQuery.data.map(exam => ({
      ...exam,
      status: completedExamIds.has(exam.id)
        ? ('da-lam' as const)
        : ('chua-lam' as const),
    }));
  }, [examsQuery.data, historyQuery.data]);

  return {
    exams,
    isPending: examsQuery.isPending,
    isError: examsQuery.isError,
    error: examsQuery.error,
    refetch: examsQuery.refetch,
  };
}
