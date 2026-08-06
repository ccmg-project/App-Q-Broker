// Pure HTTP transport cho topics endpoints.
// Không transform nghiệp vụ, không gọi store - queries.ts làm việc đó.
//
// Lưu ý: dùng authHttpClient cho mọi call.
// - Endpoint `GET /v1/topics` yêu cầu permission `read:topics`, dùng auth client
//   để tận dụng single-flight refresh token.

import type { AxiosRequestConfig } from 'axios';

import type {
  ApiEnvelope,
  QueryTopicDto,
  Topic,
  TopicCategoryValue,
  TopicListResult,
  TopicTranslation,
} from './types';
import type { ApiConfig } from '@/lib/auth/client';

import { getAuthHttpClient } from '@/lib/auth/client';
import { topicLog } from './logger';

const SCOPE = 'api';

const TOPIC_BASE_PATH = '/v1/topics';

function logCallStart(method: string, url: string, fields: Record<string, unknown> = {}) {
  topicLog.debug(SCOPE, `${method} ${url} → request`, fields);
}

function logCallOk(method: string, url: string, fields: Record<string, unknown> = {}) {
  topicLog.debug(SCOPE, `${method} ${url} ← ok`, fields);
}

function logCallErr(method: string, url: string, err: unknown) {
  const status = (err as { response?: { status?: number } })?.response?.status;
  const code = (err as { code?: string })?.code;
  topicLog.warn(SCOPE, `${method} ${url} ← fail`, {
    status,
    code,
    name: err instanceof Error ? err.name : undefined,
  });
}

/**
 * Chuẩn hoá TopicDocument (BE trả về) sang domain Topic.
 * - `id` lấy từ `id` mà BE đã map sẵn trong TopicService.mapTopic.
 * - Fallback `translations.vi` rồi tới object đầu tiên nếu thiếu.
 */
function toTopic(doc: Record<string, unknown>): Topic {
  const id = (doc.id as string | undefined) ?? (doc._id as string | undefined) ?? '';
  const translations = (doc.translations as Record<string, TopicTranslation> | undefined) ?? {};
  const fallback = translations.vi ?? Object.values(translations)[0];

  return {
    id,
    topicNumber: Number(doc.topicNumber ?? 0),
    category: (doc.category as TopicCategoryValue) ?? 'CO_SO',
    imageUrl: String(doc.imageUrl ?? ''),
    topicName: String(doc.topicName ?? fallback?.topicName ?? ''),
    description: String(doc.description ?? fallback?.description ?? ''),
    translations,
    createdAt: (doc.createdAt as string | undefined) ?? undefined,
    updatedAt: (doc.updatedAt as string | undefined) ?? undefined,
  };
}

function toTopicList(payload: unknown): Topic[] {
  if (!Array.isArray(payload))
    return [];
  return payload.map(item => toTopic(item as Record<string, unknown>));
}

function buildListQuery(query?: QueryTopicDto): Record<string, string> {
  if (!query)
    return {};
  const params: Record<string, string> = {};
  if (query.search)
    params.search = query.search;
  if (Number.isInteger(query.topicNumber))
    params.topicNumber = String(query.topicNumber);
  if (query.category)
    params.category = query.category;
  if (Number.isInteger(query.page))
    params.page = String(query.page);
  if (Number.isInteger(query.limit))
    params.limit = String(query.limit);
  if (query.sortBy)
    params.sortBy = query.sortBy;
  if (query.sortOrder)
    params.sortOrder = query.sortOrder;
  return params;
}

export type TopicsApi = {
  getAll: (query?: QueryTopicDto, config?: ApiConfig) => Promise<TopicListResult>;
  getById: (id: string, config?: ApiConfig) => Promise<Topic>;
};

export const topicApi: TopicsApi = {
  getAll(query, config) {
    const params = buildListQuery(query);
    logCallStart('GET', TOPIC_BASE_PATH, { params });
    return getAuthHttpClient()
      .get<ApiEnvelope<{
      data?: unknown[];
      total?: number;
      page?: number;
      limit?: number;
      totalPages?: number;
    }>>(TOPIC_BASE_PATH, {
        ...config,
        params,
      } as AxiosRequestConfig)
      .then((res) => {
        const payload = res.data.data ?? {};
        const list = toTopicList(payload.data ?? []);
        const result: TopicListResult = {
          topics: list,
          total: Number(payload.total ?? list.length),
          page: Number(payload.page ?? query?.page ?? 1),
          limit: Number(payload.limit ?? query?.limit ?? list.length),
          totalPages: Number(payload.totalPages ?? 1),
        };
        logCallOk('GET', TOPIC_BASE_PATH, { count: list.length });
        return result;
      })
      .catch((err) => {
        logCallErr('GET', TOPIC_BASE_PATH, err);
        throw err;
      });
  },

  getById(id, config) {
    const url = `${TOPIC_BASE_PATH}/${encodeURIComponent(id)}`;
    logCallStart('GET', url);
    return getAuthHttpClient()
      .get<ApiEnvelope<unknown>>(url, config)
      .then((res) => {
        const topic = toTopic((res.data.data ?? {}) as Record<string, unknown>);
        logCallOk('GET', url, { id: topic.id });
        return topic;
      })
      .catch((err) => {
        logCallErr('GET', url, err);
        throw err;
      });
  },
};
