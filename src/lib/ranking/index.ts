// Public API của feature ranking. UI chỉ import từ đây để tránh phụ thuộc vào cấu trúc nội bộ.

export {
  rankingApi,
  type RankingApi,
} from './api';

export {
  RankingError,
  RankingErrorCode,
  type RankingErrorCodeValue,
  toRankingError,
} from './errors';

export {
  rankingLog,
} from './logger';

export {
  rankingQueryKeys,
  useLeaderboard,
  useMyLearningStreak,
  useMyRankingProfile,
  useMyTransactions,
  useRefreshLeaderboard,
  useRefreshMyRankingProfile,
  useRefreshMyTransactions,
} from './queries';

export {
  getLeaderboard,
  getMyLearningStreak,
  getMyProfile,
  rankingStore,
} from './store';

export type {
  ApiEnvelope,
  AwardPointsInput,
  AwardPointsResult,
  LeaderboardEntry,
  LearningStreakOverview,
  PaginationMeta,
  PointTransaction,
  ProfileOverview,
  ProgressToNextTier,
  RankInfo,
  RankingEventTypeValue,
  TierDefinition,
  TransactionListResult,
  TransactionQueryDto,
} from './types';
