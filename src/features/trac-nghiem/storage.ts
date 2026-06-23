import type { ExamHistory } from './types';

import { getItem, removeItem, setItem } from '@/lib/storage';

/**
 * Tiến độ một bài thi đang làm dở, lưu cục bộ (MMKV) để cho phép tiếp tục sau.
 * Sau này khi có API có thể đồng bộ lên server.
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

const historyKey = (examId: string) => `trac-nghiem.history.${examId}`;

/** Lịch sử các lượt đã hoàn thành của một đề (lưu cục bộ, mới nhất ở đầu). */
export function getStoredHistory(examId: string): ExamHistory[] {
  return getItem<ExamHistory[]>(historyKey(examId)) ?? [];
}

export function addHistoryRecord(record: ExamHistory): void {
  const list = getStoredHistory(record.examId);
  setItem(historyKey(record.examId), [record, ...list]);
}
