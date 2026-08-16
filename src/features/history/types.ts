// Feature-local types cho màn Lịch sử làm bài.
// Tách bạch với `@/lib/exams` để:
// - UI dùng enum kebab-case thân thiện (all/pass/fail) và ngưỡng đậu riêng (50%).
// - View-model làm phẳng dữ liệu domain (ExamHistory/ExamHistoryDetailData) để render dễ.

import type {
  ExamHistory,
  ExamHistoryDetailData,
  ExamHistoryDetailQuestion,
  ExamHistoryStatistics,
} from '@/lib/exams';

/** Tab filter trên UI - mirror với mini-app. */
export type HistoryFilter = 'all' | 'dat' | 'chua-dat';

/** Ngưỡng % để tính một bài là "Đạt" trên UI (giữ 50% cho nhất quán với mini-app cũ). */
export const UI_PASS_THRESHOLD = 50;

/** Item rút gọn cho danh sách lịch sử. */
export type ExamHistoryCardItem = {
  id: string;
  examName: string;
  /** ISO datetime, vd '2026-06-15T16:16:00'. */
  date: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
};

/** Thống kê tổng hợp cho header. */
export type HistoryStats = {
  totalAttempts: number;
  averageScore: number;
  passRate: number;
};

/** Adapter: ExamHistory → ExamHistoryCardItem. */
export function toHistoryCard(item: ExamHistory): ExamHistoryCardItem {
  const correct = item.result.correctCount
    ?? item.result.correctQuestions
    ?? 0;
  const total = item.result.totalQuestions;
  const percent = item.result.percentage
    ?? (total > 0 ? Math.round((correct / total) * 100) : item.result.score);
  return {
    id: item.id,
    examName: item.examName || 'Đề thi',
    date: item.createdAt,
    scorePercent: percent,
    correctCount: correct,
    totalQuestions: total,
  };
}

/** Helper: item có pass theo UI threshold. */
export function isPassed(item: ExamHistoryCardItem): boolean {
  return item.scorePercent >= UI_PASS_THRESHOLD;
}

/** Tính stats từ danh sách card items. */
export function computeHistoryStats(
  items: ReadonlyArray<ExamHistoryCardItem>,
): HistoryStats {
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

/** Stats mặc định khi API lỗi hoặc user chưa có bài nào. */
export const EMPTY_HISTORY_STATS: HistoryStats = {
  totalAttempts: 0,
  averageScore: 0,
  passRate: 0,
};

/** Adapter: ExamHistoryStatistics (BE) → HistoryStats (UI). */
export function toHistoryStats(stats: ExamHistoryStatistics): HistoryStats {
  return {
    totalAttempts: stats.totalExams,
    averageScore: Math.round(stats.averageScore),
    passRate: Math.round(stats.passRate),
  };
}

/** Loại đáp án để render detail - mirror mini-app. */
export type HistoryOption = {
  key: string;
  text: string;
  isCorrect: boolean;
  isChosen: boolean;
};

export type HistoryQuestion = {
  questionId: string;
  content: string;
  options: HistoryOption[];
  explanation: string;
  chosenOption: string | null;
  isCorrect: boolean;
  isSkipped: boolean;
};

/** Adapter: ExamHistoryDetailQuestion → HistoryQuestion. */
export function toHistoryQuestion(
  q: ExamHistoryDetailQuestion,
): HistoryQuestion {
  const chosen = q.chosenOption ?? '';
  return {
    questionId: q.questionId,
    content: q.content,
    options: (q.options ?? []).map(opt => ({
      key: opt.key,
      text: opt.text,
      isCorrect: opt.isCorrect,
      isChosen: Boolean(chosen) && opt.key === chosen,
    })),
    explanation: q.explanation || '',
    chosenOption: chosen || null,
    isCorrect: q.isCorrect,
    isSkipped: !chosen || q.isSkipped,
  };
}

/** Adapter: ExamHistoryDetailData → view-model cho UI. */
export type HistoryDetailView = {
  id: string;
  examName: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  questions: HistoryQuestion[];
};

export function toHistoryDetail(
  data: ExamHistoryDetailData,
  fallbackName = 'Đề thi trắc nghiệm',
): HistoryDetailView {
  const total = data.totalQuestions ?? data.details.length;
  const percent = total > 0
    ? Math.round((data.correctQuestions / total) * 100)
    : data.score;
  return {
    id: data._id,
    examName: fallbackName,
    scorePercent: percent,
    correctCount: data.correctQuestions,
    totalQuestions: total,
    questions: data.details.map(toHistoryQuestion),
  };
}
