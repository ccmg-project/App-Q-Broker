// Pure HTTP transport cho essay endpoints.
// Không transform DTO, không gọi store - queries.ts làm việc đó.
//
// Lưu ý: dùng authHttpClient cho mọi call.
// - Public endpoint `GET /v1/essays`, `GET /v1/essays/category`, `GET /v1/essays/:id`
//   không yêu cầu token nhưng authHttpClient vẫn gắn bearer nếu có (không ảnh hưởng BE).
// - Các endpoint admin (create/update/delete) yêu cầu auth, nên dùng chung client
//   để tận dụng single-flight refresh token.

import type { AxiosRequestConfig } from 'axios';

import type {
  ApiEnvelope,
  CreateEssayDto,
  Essay,
  EssayCategoriesResult,
  GetEssaysQueryDto,
  UpdateEssayDto,
} from './types';
import type { ApiConfig } from '@/lib/auth/client';

import { getAuthHttpClient } from '@/lib/auth/client';
import { essayLog } from './logger';

export type EssayApi = {
  getAll: (query?: GetEssaysQueryDto, config?: ApiConfig) => Promise<Essay[]>;
  getCategories: (config?: ApiConfig) => Promise<EssayCategoriesResult>;
  getById: (id: string, config?: ApiConfig) => Promise<Essay>;
  create: (input: CreateEssayDto, config?: ApiConfig) => Promise<Essay>;
  update: (id: string, input: UpdateEssayDto, config?: ApiConfig) => Promise<Essay>;
  remove: (id: string, config?: ApiConfig) => Promise<{ message: string }>;
};

const SCOPE = 'api';
const ESSAY_BASE_PATH = '/v1/essays';

function logCallStart(method: string, url: string, fields: Record<string, unknown> = {}) {
  essayLog.debug(SCOPE, `${method} ${url} → request`, fields);
}

function logCallOk(method: string, url: string, fields: Record<string, unknown> = {}) {
  essayLog.debug(SCOPE, `${method} ${url} ← ok`, fields);
}

function logCallErr(method: string, url: string, err: unknown) {
  const status = (err as { response?: { status?: number } })?.response?.status;
  const code = (err as { code?: string })?.code;
  essayLog.warn(SCOPE, `${method} ${url} ← fail`, {
    status,
    code,
    name: err instanceof Error ? err.name : undefined,
  });
}

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function asBoolean(value: unknown, fallback = false): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function toEditor(value: unknown): Essay['lastEditedBy'] {
  if (!value || typeof value !== 'object')
    return null;
  const obj = value as Record<string, unknown>;
  return {
    id: asString(obj.id),
    username: asString(obj.username),
    displayName: asString(obj.displayName),
  };
}

function toAnnotation(value: unknown): Essay['annotations'][number] {
  if (!value || typeof value !== 'object')
    return { term: '', dictionaryId: '', startIndex: 0, endIndex: 0, field: 'content' };
  const obj = value as Record<string, unknown>;
  return {
    term: asString(obj.term),
    dictionaryId: asString(obj.dictionaryId),
    startIndex: asNumber(obj.startIndex, 0),
    endIndex: asNumber(obj.endIndex, 0),
    field: asString(obj.field, 'content'),
    optionIndex: typeof obj.optionIndex === 'number' ? obj.optionIndex : null,
  };
}

/**
 * Chuẩn hoá EssayDocument (BE trả về) sang domain Essay.
 * - `id` lấy từ virtual `id` (Mongoose đã setup), fallback `_id`.
 * - Field optional có default an toàn để UI không vỡ khi BE thiếu field.
 */
function toEssay(doc: Record<string, unknown>): Essay {
  const id
    = (doc.id as string | undefined)
      ?? (doc._id as string | undefined)
      ?? '';
  return {
    id,
    content: asString(doc.content),
    tag: asString(doc.tag),
    category: asString(doc.category, 'CO_SO') as Essay['category'],
    topicNumber:
      doc.topicNumber === null || doc.topicNumber === undefined
        ? null
        : asNumber(doc.topicNumber, 0) || null,
    keywords: asArray<string>(doc.keywords),
    annotations: asArray<Record<string, unknown>>(doc.annotations).map(toAnnotation),
    isVerified: asBoolean(doc.isVerified),
    isLawUpdating: asBoolean(doc.isLawUpdating),
    isPriority: asBoolean(doc.isPriority),
    lastEditedBy: toEditor(doc.lastEditedBy),
    createdAt: asString(doc.createdAt),
    updatedAt: asString(doc.updatedAt),
  };
}

function toEssayList(payload: unknown): Essay[] {
  if (!Array.isArray(payload))
    return [];
  return payload.map(item => toEssay(item as Record<string, unknown>));
}

function buildListQuery(query?: GetEssaysQueryDto): Record<string, string> {
  const params: Record<string, string> = {};
  if (query?.category)
    params.category = query.category;
  if (query?.search && query.search.trim().length > 0)
    params.search = query.search.trim();
  return params;
}

export const essayApi: EssayApi = {
  getAll(query, config) {
    const params = buildListQuery(query);
    const url = ESSAY_BASE_PATH;
    logCallStart('GET', url, { params });
    return getAuthHttpClient()
      .get<ApiEnvelope<unknown[]>>(url, {
        ...config,
        params,
      } as AxiosRequestConfig)
      .then((res) => {
        const list = toEssayList(res.data.data);
        logCallOk('GET', url, { count: list.length });
        return list;
      })
      .catch((err) => {
        logCallErr('GET', url, err);
        throw err;
      });
  },

  getCategories(config) {
    const url = `${ESSAY_BASE_PATH}/category`;
    logCallStart('GET', url);
    return getAuthHttpClient()
      .get<ApiEnvelope<EssayCategoriesResult>>(url, config)
      .then((res) => {
        const data = res.data.data ?? { categories: [] };
        logCallOk('GET', url, { count: data.categories?.length ?? 0 });
        return data;
      })
      .catch((err) => {
        logCallErr('GET', url, err);
        throw err;
      });
  },

  getById(id, config) {
    const url = `${ESSAY_BASE_PATH}/${encodeURIComponent(id)}`;
    logCallStart('GET', url);
    return getAuthHttpClient()
      .get<ApiEnvelope<unknown>>(url, config)
      .then((res) => {
        const essay = toEssay((res.data.data ?? {}) as Record<string, unknown>);
        logCallOk('GET', url, { id: essay.id });
        return essay;
      })
      .catch((err) => {
        logCallErr('GET', url, err);
        throw err;
      });
  },

  create(input, config) {
    const url = ESSAY_BASE_PATH;
    logCallStart('POST', url, {
      fields: Object.keys(input),
      category: input.category,
      hasContent: input.content.length > 0,
    });
    return getAuthHttpClient()
      .post<ApiEnvelope<unknown>>(url, input, config)
      .then((res) => {
        const essay = toEssay((res.data.data ?? {}) as Record<string, unknown>);
        logCallOk('POST', url, { id: essay.id });
        return essay;
      })
      .catch((err) => {
        logCallErr('POST', url, err);
        throw err;
      });
  },

  update(id, input, config) {
    const url = `${ESSAY_BASE_PATH}/${encodeURIComponent(id)}`;
    logCallStart('PATCH', url, { fields: Object.keys(input) });
    return getAuthHttpClient()
      .patch<ApiEnvelope<unknown>>(url, input, config)
      .then((res) => {
        const essay = toEssay((res.data.data ?? {}) as Record<string, unknown>);
        logCallOk('PATCH', url, { id: essay.id });
        return essay;
      })
      .catch((err) => {
        logCallErr('PATCH', url, err);
        throw err;
      });
  },

  remove(id, config) {
    const url = `${ESSAY_BASE_PATH}/${encodeURIComponent(id)}`;
    logCallStart('DELETE', url);
    return getAuthHttpClient()
      .delete<ApiEnvelope<{ message: string }>>(url, config)
      .then((res) => {
        const message = res.data.data?.message ?? 'Xóa bài luận thành công';
        logCallOk('DELETE', url, { id });
        return { message };
      })
      .catch((err) => {
        logCallErr('DELETE', url, err);
        throw err;
      });
  },
};
