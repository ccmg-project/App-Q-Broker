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
};

export type LearningStreakOverview = {
  currentStreakDays: number;
  todayCompleted: boolean;
  longestStreakDays: number;
  nextMilestone: number | null;
};
