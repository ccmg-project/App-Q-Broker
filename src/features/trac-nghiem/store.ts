import type { Exam, ExamCategory, Question } from './types';

import { create } from 'zustand';
import { createSelectors } from '@/lib/utils';

/**
 * Đề tự luyện (custom exam) vừa được tạo và đang làm dở trong phiên hiện tại.
 *
 * `POST /v1/custom-exams` trả luôn nội dung câu hỏi đã populate và là một
 * mutation nên không gọi lại được. Vì vậy màn tạo đề lưu tạm kết quả vào store
 * này để màn làm bài (`lam-bai-tu-luyen`) đọc ra, thay vì nhét cả bộ câu hỏi
 * vào tham số điều hướng.
 */
export type ActiveCustomExam = {
  exam: Exam;
  questions: Question[];
  category: ExamCategory;
};

type CustomExamState = {
  active: ActiveCustomExam | null;
  setActive: (value: ActiveCustomExam) => void;
  clear: () => void;
};

const _useCustomExamStore = create<CustomExamState>(set => ({
  active: null,
  setActive: value => set({ active: value }),
  clear: () => set({ active: null }),
}));

export const useCustomExamStore = createSelectors(_useCustomExamStore);
