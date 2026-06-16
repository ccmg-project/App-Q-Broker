import type { ExamHistoryItem, HistoryStats } from '@/features/home/history-types';

/** Ngưỡng % để tính một bài là "Đạt". */
export const PASS_THRESHOLD = 50;

export const EXAM_HISTORY: ExamHistoryItem[] = [
  {
    id: 'h1',
    examName: 'Đề Cơ Sở Số 1',
    date: '2026-06-15T16:16:00',
    scorePercent: 43,
    correctCount: 17,
    totalQuestions: 40,
  },
];

export function isPassed(item: ExamHistoryItem): boolean {
  return item.scorePercent >= PASS_THRESHOLD;
}

/** Tính thống kê tổng hợp từ danh sách lịch sử — đổi nguồn dữ liệu là số liệu tự cập nhật. */
export function computeHistoryStats(items: ExamHistoryItem[]): HistoryStats {
  const totalAttempts = items.length;
  if (totalAttempts === 0) {
    return { totalAttempts: 0, averageScore: 0, passRate: 0 };
  }

  const averageScore = Math.round(
    items.reduce((sum, item) => sum + item.scorePercent, 0) / totalAttempts,
  );
  const passedCount = items.filter(isPassed).length;
  const passRate = Math.round((passedCount / totalAttempts) * 100);

  return { totalAttempts, averageScore, passRate };
}
