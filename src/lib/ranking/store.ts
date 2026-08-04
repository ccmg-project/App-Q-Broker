// Zustand store cho ranking module.
// Cache ranking data trong memory để các component có thể access nhanh.
// Lưu ý: Ranking data KHÔNG persist vào storage vì nó luôn được fetch từ server.

import type {
  LeaderboardEntry,
  LearningStreakOverview,
  ProfileOverview,
} from './types';
import { create } from 'zustand';
import { rankingLog } from './logger';

const SCOPE = 'store';

type RankingState = {
  // Cached profile overview của user hiện tại
  myProfile: ProfileOverview | null;
  // Cached learning streak của user hiện tại
  myLearningStreak: LearningStreakOverview | null;
  // Cached leaderboard
  leaderboard: LeaderboardEntry[] | null;

  // Actions
  setMyProfile: (profile: ProfileOverview | null) => void;
  setMyLearningStreak: (streak: LearningStreakOverview | null) => void;
  setLeaderboard: (entries: LeaderboardEntry[] | null) => void;
  clearCache: () => void;
};

export const rankingStore = create<RankingState>(set => ({
  myProfile: null,
  myLearningStreak: null,
  leaderboard: null,

  setMyProfile: (profile) => {
    rankingLog.debug(SCOPE, 'setMyProfile', {
      hasProfile: Boolean(profile),
      totalPoints: profile?.totalPoints,
    });
    set({ myProfile: profile });
  },

  setMyLearningStreak: (streak) => {
    rankingLog.debug(SCOPE, 'setMyLearningStreak', {
      hasStreak: Boolean(streak),
      currentStreakDays: streak?.currentStreakDays,
    });
    set({ myLearningStreak: streak });
  },

  setLeaderboard: (entries) => {
    rankingLog.debug(SCOPE, 'setLeaderboard', {
      count: entries?.length ?? 0,
    });
    set({ leaderboard: entries });
  },

  clearCache: () => {
    rankingLog.debug(SCOPE, 'clearCache');
    set({
      myProfile: null,
      myLearningStreak: null,
      leaderboard: null,
    });
  },
}));

// Selector helpers để truy cập nhanh
export const getMyProfile = () => rankingStore.getState().myProfile;
export const getMyLearningStreak = () => rankingStore.getState().myLearningStreak;
export const getLeaderboard = () => rankingStore.getState().leaderboard;
