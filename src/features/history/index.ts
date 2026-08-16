// Public API của feature history.
// UI / app routes chỉ import từ đây để tránh phụ thuộc cấu trúc nội bộ.

export { HistoryDetailScreen } from './history-detail-screen';
export { HistoryScreen } from './history-screen';

export {
  computeHistoryStats,
  EMPTY_HISTORY_STATS,
  type ExamHistoryCardItem,
  type HistoryDetailView,
  type HistoryFilter,
  type HistoryQuestion,
  type HistoryStats,
  isPassed,
  toHistoryCard,
  toHistoryDetail,
  toHistoryQuestion,
  toHistoryStats,
  UI_PASS_THRESHOLD,
} from './types';
