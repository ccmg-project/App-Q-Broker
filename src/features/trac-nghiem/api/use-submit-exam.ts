import type { BeSubmitExamBody, BeSubmitExamResult } from './types';

import { createMutation } from 'react-query-kit';

import { client, queryClient } from '@/lib/api';

export type SubmitExamVariables = BeSubmitExamBody & {
  examId: string;
  /**
   * Tạo một lần cho mỗi lượt nộp và giữ nguyên khi retry — BE bắt buộc header
   * này cho `POST /v1/exams/:examId/submit`, dùng nó để chống ghi trùng lịch sử.
   */
  idempotencyKey: string;
};

/**
 * `POST /v1/exams/:examId/submit`.
 *
 * BE luôn chấm lại điểm từ dữ liệu gốc nên `correctCount`/`totalQuestions` gửi
 * lên chỉ mang tính tham khảo; kết quả hiển thị phải lấy từ response.
 */
export const useSubmitExam = createMutation<
  BeSubmitExamResult,
  SubmitExamVariables,
  Error
>({
  mutationFn: async ({ examId, idempotencyKey, ...body }) => {
    const response = await client.request<{ data: BeSubmitExamResult }>({
      url: `/v1/exams/${examId}/submit`,
      method: 'POST',
      headers: { 'Idempotency-Key': idempotencyKey },
      data: body,
    });
    return response.data.data;
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['exam-history'] });
    queryClient.invalidateQueries({ queryKey: ['exam-history-by-exam'] });
    queryClient.invalidateQueries({ queryKey: ['exam-statistics'] });
  },
});
