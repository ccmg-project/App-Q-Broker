// Domain models và DTOs cho ranking module.
// Phản ánh đúng hợp đồng API của RankingController (xem service/src/modules/ranking).

/**
 * Tier definition - khớp với TierDefinition ở backend.
 */
export type TierDefinition = {
  code: string;
  name: string;
  threshold: number;
  order: number;
};

/**
 * Progress đến tier tiếp theo.
 */
export type ProgressToNextTier = {
  current: number;
  required: number;
  remaining: number;
};

/**
 * Thông tin rank của user trong bảng xếp hạng.
 */
export type RankInfo = {
  rank: number | null;
  pointsToOvertakePrevious: number;
  displayName?: string;
  avatar?: string;
  tier?: TierDefinition;
  totalPoints?: number;
  tierReachedAt?: Date;
  lastPointEarnedAt?: Date;
};

/**
 * Profile overview của user hiện tại - response của GET /v1/ranking/me.
 */
export type ProfileOverview = {
  userId: string;
  totalPoints: number;
  tier: TierDefinition;
  nextTier: TierDefinition | null;
  progressToNextTier: ProgressToNextTier;
  rank: RankInfo;
  lastPointEarnedAt: Date | null;
};

/**
 * Learning streak overview - response của GET /v1/ranking/me/learning-streak.
 */
export type LearningStreakOverview = {
  currentStreakDays: number;
  longestStreakDays: number;
  lastActivityDateKey: string | null;
  todayCompleted: boolean;
  awardedMilestones: number[];
  nextMilestone: number | null;
};

/**
 * Một item trong leaderboard - response của GET /v1/ranking/leaderboard.
 */
export type LeaderboardEntry = {
  rank: number;
  userId: string | null;
  displayName: string | null;
  avatar: string | null;
  tier: TierDefinition;
  totalPoints: number;
  tierReachedAt: Date | null;
  lastPointEarnedAt: Date | null;
};

/**
 * Point transaction record - một dòng trong lịch sử điểm.
 */
export type PointTransaction = {
  id: string;
  eventType: string;
  sourceId: string;
  requestedPoints: number;
  awardedPoints: number;
  dailyCapApplied: boolean;
  metadata: Record<string, unknown>;
  createdAt: Date;
};

/**
 * Phân trang cho transaction list.
 */
export type PaginationMeta = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

/**
 * Danh sách point transactions có phân trang - response của GET /v1/ranking/transactions.
 */
export type TransactionListResult = {
  data: PointTransaction[];
  meta: PaginationMeta;
};

/**
 * Ranking event types - khớp với RankingEventType enum ở backend.
 */
export const RankingEventType = {
  DAILY_LOGIN: 'daily_login',
  VIDEO_LESSON_COMPLETE: 'video_lesson_complete',
  INTERACTIVE_LESSON_COMPLETE: 'interactive_lesson_complete',
  CORRECT_QUESTION: 'correct_question',
  PRACTICE_COMPLETE: 'practice_complete',
  MOCK_EXAM_SUBMIT: 'mock_exam_submit',
  MINI_GAME_COMPLETE: 'mini_game_complete',
  DAILY_MISSION_COMPLETE: 'daily_mission_complete',
  WEEKLY_MISSION_COMPLETE: 'weekly_mission_complete',
  LEARNING_STREAK: 'learning_streak',
} as const;

export type RankingEventTypeValue = (typeof RankingEventType)[keyof typeof RankingEventType];

/**
 * Input để award points (phía client thường không gọi trực tiếp, BE trigger qua event handlers).
 */
export type AwardPointsInput = {
  userId: string;
  eventType: RankingEventTypeValue | string;
  sourceId: string;
  idempotencyKey?: string;
  metadata?: Record<string, unknown>;
  occurredAt?: Date;
};

/**
 * Result của award points.
 */
export type AwardPointsResult = {
  requestedPoints: number;
  awardedPoints: number;
  totalPoints: number;
  tier: TierDefinition;
  previousTier?: TierDefinition;
  tierChanged: boolean;
  dailyCapReached: boolean;
  dailyCapApplied: boolean;
};

// DTOs cho query params

export type TransactionQueryDto = {
  page?: number;
  limit?: number;
};

// API response shape - server luôn gói payload trong `data` (xem ApiResponse service).
export type ApiEnvelope<T> = { data: T };
