import { getItem, removeItem, setItem } from '@/lib/storage';

/**
 * Tiến độ một bài thi đang làm dở, lưu cục bộ (MMKV) để cho phép tiếp tục sau.
 * Chỉ dữ liệu dang dở nằm ở máy; lịch sử các lượt đã nộp do BE quản lý
 * (`GET /v1/users/me/exam-history`).
 */
export type ExamProgress = {
  examId: string;
  answers: Record<string, string>;
  currentIndex: number;
  elapsed: number;
  updatedAt: number;
};

const progressKey = (examId: string) => `trac-nghiem.progress.${examId}`;

export function getExamProgress(examId: string): ExamProgress | null {
  return getItem<ExamProgress>(progressKey(examId));
}

export function saveExamProgress(progress: ExamProgress): void {
  setItem(progressKey(progress.examId), progress);
}

export function clearExamProgress(examId: string): void {
  removeItem(progressKey(examId));
}
