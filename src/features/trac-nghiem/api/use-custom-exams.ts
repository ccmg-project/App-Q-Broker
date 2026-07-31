import type { Exam, ExamCategory, Question } from '../types';
import type {
  BeCustomExam,
  BeSubmitCustomExamBody,
  BeSubmitExamResult,
} from './types';

import { createMutation } from 'react-query-kit';

import { client, queryClient, request } from '@/lib/api';
import { mapCustomExam, toBeCategory } from './mappers';

type CreateCustomExamVariables = {
  category: ExamCategory;
  name?: string;
  /** Thời gian làm bài tính bằng phút. */
  time?: number;
};

/**
 * `POST /v1/custom-exams` — mỗi user chỉ được có một đề tự luyện đang tồn tại
 * cho mỗi danh mục; tạo đề mới khi chưa xoá/nộp đề cũ sẽ bị BE từ chối.
 *
 * Khác đề thường: response đã populate sẵn nội dung câu hỏi nên làm bài được
 * ngay, không cần gọi thêm request nào.
 */
export const useCreateCustomExam = createMutation<
  { exam: Exam; questions: Question[] },
  CreateCustomExamVariables,
  Error
>({
  mutationFn: async ({ category, name, time }) => {
    const customExam = await request<BeCustomExam>({
      url: '/v1/custom-exams',
      method: 'POST',
      data: { category: toBeCategory(category), name, time },
    });
    return mapCustomExam(customExam);
  },
});

export type SubmitCustomExamVariables = Omit<
  BeSubmitCustomExamBody,
  'category'
> & {
  category: ExamCategory;
  /** Xem ghi chú ở `useSubmitExam` — BE cũng bắt buộc header này. */
  idempotencyKey: string;
};

/** `POST /v1/custom-exams/submit`. */
export const useSubmitCustomExam = createMutation<
  BeSubmitExamResult,
  SubmitCustomExamVariables,
  Error
>({
  mutationFn: async ({ idempotencyKey, category, ...body }) => {
    const response = await client.request<{ data: BeSubmitExamResult }>({
      url: '/v1/custom-exams/submit',
      method: 'POST',
      headers: { 'Idempotency-Key': idempotencyKey },
      data: { ...body, category: toBeCategory(category) },
    });
    return response.data.data;
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['exam-history'] });
    queryClient.invalidateQueries({ queryKey: ['exam-statistics'] });
  },
});

/** `DELETE /v1/custom-exams?category=` — bỏ đề tự luyện đang dở. */
export const useDeleteCustomExam = createMutation<
  unknown,
  { category: ExamCategory },
  Error
>({
  mutationFn: ({ category }) =>
    request({
      url: '/v1/custom-exams',
      method: 'DELETE',
      params: { category: toBeCategory(category) },
    }),
});
