export type PrivacyInfo = {
  isAnonymous: boolean;
  effectiveDisplayName?: string;
};

export type MyRankResponse = {
  rank: number;
  point: number;
  tier: string;
  pointsNeeded: number;
  percentage: number;
  privacy?: PrivacyInfo;
  nextRankPoint?: number;
  /** Tỉ lệ trả lời đúng (0-100). Optional - API hiện chưa trả về. */
  accuracyPercentage?: number;
};

export type LearningStreakOverview = {
  currentStreakDays: number;
  todayCompleted: boolean;
  longestStreakDays: number;
  nextMilestone: number | null;
};

export type LeaderboardItem = {
  rank: number;
  displayName: string;
  avatar?: string;
  zaloId?: string;
  point: number;
  tier: string;
  isCurrentUser?: boolean;
  isAnonymous?: boolean;
  privacy?: PrivacyInfo;
};

export type LeaderboardPeriod = 'all_time' | 'week' | 'month' | 'year';

export type RankingPointRules = {
  dailyLogin: number;
  correctQuestion: number;
  interactiveLessonComplete: number;
  videoLessonComplete: number;
  miniGameComplete: number;
  miniGameFirstCompletionBonus?: number;
  miniGamePerfectBonus?: number;
  mockExamMilestones?: Record<string, number>;
  learningStreak?: Record<string, number>;
};

export type TierConfigItem = {
  code: string;
  name: string;
  threshold: number;
  order: number;
  icon?: string;
};

export type RankingConfigResponse = {
  dailyPointCap: number;
  pointRules: RankingPointRules;
  tiers: TierConfigItem[];
};
