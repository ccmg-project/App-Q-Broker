export type HistoryFilter = 'all' | 'dat' | 'chua-dat';

export type ExamHistoryItem = {
  id: string;
  examName: string;
  /** ISO datetime, vd '2026-06-15T16:16:00' */
  date: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
};

export type HistoryStats = {
  /** Tổng số bài đã làm */
  totalAttempts: number;
  /** Điểm trung bình (%) */
  averageScore: number;
  /** Tỉ lệ đạt (%) */
  passRate: number;
};
