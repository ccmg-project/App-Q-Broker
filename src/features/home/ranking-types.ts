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
