// Pure HTTP transport cho ranking endpoints.
// Không transform DTO, không gọi store - queries.ts làm việc đó.
//
// Dùng authHttpClient cho mọi call để tận dụng single-flight refresh token.

import type {
  ApiEnvelope,
  AwardPointsInput,
  AwardPointsResult,
  LeaderboardEntry,
  LearningStreakOverview,
  ProfileOverview,
  TransactionListResult,
  TransactionQueryDto,
} from './types';
import type { ApiConfig } from '@/lib/auth/client';
import { getAuthHttpClient } from '@/lib/auth/client';
import { toRankingError } from './errors';
import { rankingLog } from './logger';

export type RankingApi = {
  /** GET /v1/ranking/me - Lấy profile overview của user hiện tại */
  getMe: (config?: ApiConfig) => Promise<ProfileOverview>;
  /** GET /v1/ranking/me/learning-streak - Lấy learning streak của user hiện tại */
  getMyLearningStreak: (config?: ApiConfig) => Promise<LearningStreakOverview>;
  /** GET /v1/ranking/leaderboard - Lấy top 100 leaderboard */
  getLeaderboard: (config?: ApiConfig) => Promise<LeaderboardEntry[]>;
  /** GET /v1/ranking/transactions - Lấy lịch sử point transactions của user hiện tại */
  getTransactions: (query?: TransactionQueryDto, config?: ApiConfig) => Promise<TransactionListResult>;
  /** POST /v1/ranking/award - Award points cho user (thường do BE trigger, client hiếm khi gọi) */
  awardPoints: (input: AwardPointsInput, config?: ApiConfig) => Promise<AwardPointsResult>;
};

const SCOPE = 'api';
const RANKING_BASE_PATH = '/v1/ranking';

function logCallStart(method: string, url: string, fields: Record<string, unknown> = {}) {
  rankingLog.debug(SCOPE, `${method} ${url} → request`, fields);
}

function logCallOk(method: string, url: string, fields: Record<string, unknown> = {}) {
  rankingLog.debug(SCOPE, `${method} ${url} ← ok`, fields);
}

function logCallErr(method: string, url: string, err: unknown) {
  const status = (err as { response?: { status?: number } })?.response?.status;
  const code = (err as { code?: string })?.code;
  rankingLog.warn(SCOPE, `${method} ${url} ← fail`, {
    status,
    code,
    name: err instanceof Error ? err.name : undefined,
  });
}

// Parse ISO date string sang Date object
function parseDate(value: unknown): Date | null {
  if (!value)
    return null;
  if (value instanceof Date)
    return value;
  if (typeof value === 'string') {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }
  return null;
}

// Chuẩn hoá response từ server sang domain model
function normalizeProfileOverview(raw: Record<string, unknown>): ProfileOverview {
  const rank = raw.rank as Record<string, unknown> | null;
  const tier = raw.tier as Record<string, unknown> | undefined;
  const nextTier = raw.nextTier as Record<string, unknown> | null;

  return {
    userId: String(raw.userId ?? ''),
    totalPoints: Number(raw.totalPoints ?? 0),
    tier: {
      code: String(tier?.code ?? ''),
      name: String(tier?.name ?? ''),
      threshold: Number(tier?.threshold ?? 0),
      order: Number(tier?.order ?? 0),
    },
    nextTier: nextTier
      ? {
          code: String(nextTier.code ?? ''),
          name: String(nextTier.name ?? ''),
          threshold: Number(nextTier.threshold ?? 0),
          order: Number(nextTier.order ?? 0),
        }
      : null,
    progressToNextTier: {
      current: Number((raw.progressToNextTier as Record<string, unknown>)?.current ?? 0),
      required: Number((raw.progressToNextTier as Record<string, unknown>)?.required ?? 0),
      remaining: Number((raw.progressToNextTier as Record<string, unknown>)?.remaining ?? 0),
    },
    rank: {
      rank: rank?.rank != null ? Number(rank.rank) : null,
      pointsToOvertakePrevious: Number(rank?.pointsToOvertakePrevious ?? 0),
      displayName: rank?.displayName as string | undefined,
      avatar: rank?.avatar as string | undefined,
      tier: rank?.tier
        ? {
            code: String((rank.tier as Record<string, unknown>)?.code ?? ''),
            name: String((rank.tier as Record<string, unknown>)?.name ?? ''),
            threshold: Number((rank.tier as Record<string, unknown>)?.threshold ?? 0),
            order: Number((rank.tier as Record<string, unknown>)?.order ?? 0),
          }
        : undefined,
      totalPoints: rank?.totalPoints != null ? Number(rank.totalPoints) : undefined,
      tierReachedAt: parseDate(rank?.tierReachedAt) ?? undefined,
      lastPointEarnedAt: parseDate(rank?.lastPointEarnedAt) ?? undefined,
    },
    lastPointEarnedAt: parseDate(raw.lastPointEarnedAt),
  };
}

function normalizeLearningStreakOverview(raw: Record<string, unknown>): LearningStreakOverview {
  return {
    currentStreakDays: Number(raw.currentStreakDays ?? 0),
    longestStreakDays: Number(raw.longestStreakDays ?? 0),
    lastActivityDateKey: raw.lastActivityDateKey as string | null,
    todayCompleted: Boolean(raw.todayCompleted),
    awardedMilestones: Array.isArray(raw.awardedMilestones)
      ? (raw.awardedMilestones as unknown[]).map(n => Number(n))
      : [],
    nextMilestone: raw.nextMilestone != null ? Number(raw.nextMilestone) : null,
  };
}

function normalizeLeaderboardEntry(raw: Record<string, unknown>): LeaderboardEntry {
  const tier = raw.tier as Record<string, unknown> | undefined;

  return {
    rank: Number(raw.rank ?? 0),
    userId: raw.userId as string | null,
    displayName: raw.displayName as string | null,
    avatar: raw.avatar as string | null,
    tier: {
      code: String(tier?.code ?? ''),
      name: String(tier?.name ?? ''),
      threshold: Number(tier?.threshold ?? 0),
      order: Number(tier?.order ?? 0),
    },
    totalPoints: Number(raw.totalPoints ?? 0),
    tierReachedAt: parseDate(raw.tierReachedAt),
    lastPointEarnedAt: parseDate(raw.lastPointEarnedAt),
  };
}

function normalizeLeaderboardList(raw: unknown): LeaderboardEntry[] {
  if (!Array.isArray(raw))
    return [];
  return raw.map(item => normalizeLeaderboardEntry(item as Record<string, unknown>));
}

function normalizePointTransaction(raw: Record<string, unknown>) {
  return {
    id: String(raw.id ?? ''),
    eventType: String(raw.eventType ?? ''),
    sourceId: String(raw.sourceId ?? ''),
    requestedPoints: Number(raw.requestedPoints ?? 0),
    awardedPoints: Number(raw.awardedPoints ?? 0),
    dailyCapApplied: Boolean(raw.dailyCapApplied),
    metadata: (raw.metadata as Record<string, unknown>) ?? {},
    createdAt: parseDate(raw.createdAt) ?? new Date(),
  };
}

function normalizeTransactionListResult(raw: Record<string, unknown>): TransactionListResult {
  const data = Array.isArray(raw.data) ? raw.data : [];
  const meta = raw.meta as Record<string, unknown> | undefined;

  return {
    data: data.map(item => normalizePointTransaction(item as Record<string, unknown>)),
    meta: {
      total: Number(meta?.total ?? 0),
      page: Number(meta?.page ?? 1),
      limit: Number(meta?.limit ?? 20),
      totalPages: Number(meta?.totalPages ?? 0),
    },
  };
}

function buildTransactionQuery(query?: TransactionQueryDto): Record<string, string> {
  const params: Record<string, string> = {};
  if (query?.page != null)
    params.page = String(query.page);
  if (query?.limit != null)
    params.limit = String(query.limit);
  return params;
}

export const rankingApi: RankingApi = {
  getMe(config) {
    logCallStart('GET', `${RANKING_BASE_PATH}/me`);
    return getAuthHttpClient()
      .get<ApiEnvelope<Record<string, unknown>>>(`${RANKING_BASE_PATH}/me`, config)
      .then((res) => {
        const data = normalizeProfileOverview(res.data.data ?? {});
        logCallOk('GET', `${RANKING_BASE_PATH}/me`, { userId: data.userId });
        return data;
      })
      .catch((err) => {
        logCallErr('GET', `${RANKING_BASE_PATH}/me`, err);
        throw toRankingError(err);
      });
  },

  getMyLearningStreak(config) {
    logCallStart('GET', `${RANKING_BASE_PATH}/me/learning-streak`);
    return getAuthHttpClient()
      .get<ApiEnvelope<Record<string, unknown>>>(`${RANKING_BASE_PATH}/me/learning-streak`, config)
      .then((res) => {
        const data = normalizeLearningStreakOverview(res.data.data ?? {});
        logCallOk('GET', `${RANKING_BASE_PATH}/me/learning-streak`, {
          currentStreakDays: data.currentStreakDays,
        });
        return data;
      })
      .catch((err) => {
        logCallErr('GET', `${RANKING_BASE_PATH}/me/learning-streak`, err);
        throw toRankingError(err);
      });
  },

  getLeaderboard(config) {
    logCallStart('GET', `${RANKING_BASE_PATH}/leaderboard`);
    return getAuthHttpClient()
      .get<ApiEnvelope<unknown[]>>(`${RANKING_BASE_PATH}/leaderboard`, config)
      .then((res) => {
        const list = normalizeLeaderboardList(res.data.data);
        logCallOk('GET', `${RANKING_BASE_PATH}/leaderboard`, { count: list.length });
        return list;
      })
      .catch((err) => {
        logCallErr('GET', `${RANKING_BASE_PATH}/leaderboard`, err);
        throw toRankingError(err);
      });
  },

  getTransactions(query, config) {
    const params = buildTransactionQuery(query);
    logCallStart('GET', `${RANKING_BASE_PATH}/transactions`, { params });
    return getAuthHttpClient()
      .get<ApiEnvelope<Record<string, unknown>>>(`${RANKING_BASE_PATH}/transactions`, {
        ...config,
        params,
      })
      .then((res) => {
        const data = normalizeTransactionListResult(res.data.data ?? {});
        logCallOk('GET', `${RANKING_BASE_PATH}/transactions`, {
          count: data.data.length,
          total: data.meta.total,
        });
        return data;
      })
      .catch((err) => {
        logCallErr('GET', `${RANKING_BASE_PATH}/transactions`, err);
        throw toRankingError(err);
      });
  },

  awardPoints(input, config) {
    logCallStart('POST', `${RANKING_BASE_PATH}/award`, {
      eventType: input.eventType,
      sourceId: input.sourceId,
    });
    return getAuthHttpClient()
      .post<ApiEnvelope<Record<string, unknown>>>(`${RANKING_BASE_PATH}/award`, input, config)
      .then((res) => {
        const raw = res.data.data ?? {};
        const tier = raw.tier as Record<string, unknown> | undefined;
        rankingLog.debug(SCOPE, `${'POST'} ${RANKING_BASE_PATH}/award ← ok`, {
          awardedPoints: Number(raw.awardedPoints ?? 0),
          tierChanged: Boolean(raw.tierChanged),
        });
        return {
          requestedPoints: Number(raw.requestedPoints ?? 0),
          awardedPoints: Number(raw.awardedPoints ?? 0),
          totalPoints: Number(raw.totalPoints ?? 0),
          tier: {
            code: String(tier?.code ?? ''),
            name: String(tier?.name ?? ''),
            threshold: Number(tier?.threshold ?? 0),
            order: Number(tier?.order ?? 0),
          },
          previousTier: raw.previousTier
            ? {
                code: String((raw.previousTier as Record<string, unknown>)?.code ?? ''),
                name: String((raw.previousTier as Record<string, unknown>)?.name ?? ''),
                threshold: Number((raw.previousTier as Record<string, unknown>)?.threshold ?? 0),
                order: Number((raw.previousTier as Record<string, unknown>)?.order ?? 0),
              }
            : undefined,
          tierChanged: Boolean(raw.tierChanged),
          dailyCapReached: Boolean(raw.dailyCapReached),
          dailyCapApplied: Boolean(raw.dailyCapApplied),
        };
      })
      .catch((err) => {
        logCallErr('POST', `${RANKING_BASE_PATH}/award`, err);
        throw toRankingError(err);
      });
  },
};
