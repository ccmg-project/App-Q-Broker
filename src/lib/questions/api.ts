// Pure HTTP transport cho questions endpoints.
// Không transform nghiệp vụ, không gọi store - queries.ts làm việc đó.
//
// Lưu ý: dùng authHttpClient cho mọi call.
// - Endpoint `GET /v1/questions/practice/topic/:topicNumber` yêu cầu permission
//   `read:questions`, dùng auth client để tận dụng single-flight refresh token.

import type { AxiosRequestConfig } from 'axios';

import type {
  ApiEnvelope,
  QueryPracticeQuestionDto,
  Question,
  QuestionTranslation,
  QuestionTranslationAnswer,
} from './types';

import type { ApiConfig } from '@/lib/auth/client';
import { getAuthHttpClient } from '@/lib/auth/client';
import { questionLog } from './logger';

export type QuestionApi = {
  getPracticeByTopicNumber: (
    query: QueryPracticeQuestionDto,
    config?: ApiConfig,
  ) => Promise<Question[]>;
  /**
   * Lấy chi tiết 1 câu hỏi theo id, kèm audio presigned URL.
   * Gọi `GET /v1/questions/:id?lang=...`.
   */
  getById: (
    id: string,
    lang?: string,
    config?: ApiConfig,
  ) => Promise<Question>;
  /**
   * Lấy nhiều câu hỏi song song theo danh sách ids.
   * Tự chạy `getById` cho từng id (Promise.all) - BE chưa expose endpoint bulk,
   * nên gọi song song là cách hiệu quả nhất.
   * Trả về mảng cùng thứ tự với `ids`, slot lỗi trả về `null`.
   */
  getByIds: (
    ids: string[],
    lang?: string,
    config?: ApiConfig,
  ) => Promise<Array<Question | null>>;
};

const SCOPE = 'api';
const QUESTION_BASE_PATH = '/v1/questions';

function logCallStart(method: string, url: string, fields: Record<string, unknown> = {}) {
  questionLog.debug(SCOPE, `${method} ${url} → request`, fields);
}

function logCallOk(method: string, url: string, fields: Record<string, unknown> = {}) {
  questionLog.debug(SCOPE, `${method} ${url} ← ok`, fields);
}

function logCallErr(method: string, url: string, err: unknown) {
  const status = (err as { response?: { status?: number } })?.response?.status;
  const code = (err as { code?: string })?.code;
  questionLog.warn(SCOPE, `${method} ${url} ← fail`, {
    status,
    code,
    name: err instanceof Error ? err.name : undefined,
  });
}

/**
 * Chuẩn hoá một đáp án trong bản dịch - giữ nguyên audioKey/audioPresignedUrl/audioMissing
 * để UI có thể phát trực tiếp URL đã ký mà không cần gọi thêm endpoint nào.
 */
function toAnswer(raw: unknown): QuestionTranslationAnswer {
  const option = (raw as Record<string, unknown> | undefined) ?? {};
  return {
    id: String(option.id ?? ''),
    text: String(option.text ?? ''),
    audioKey: typeof option.audioKey === 'string' && option.audioKey.length > 0
      ? option.audioKey
      : undefined,
    audioPresignedUrl: typeof option.audioPresignedUrl === 'string' && option.audioPresignedUrl.length > 0
      ? option.audioPresignedUrl
      : undefined,
    audioMissing: option.audioMissing === true,
  };
}

/**
 * Chuẩn hoá một bản dịch - tương tự giữ audioKey/audioPresignedUrl/audioMissing
 * cho nội dung câu hỏi.
 */
function toTranslation(raw: unknown): QuestionTranslation {
  const trans = (raw as Record<string, unknown> | undefined) ?? {};
  const answers = Array.isArray(trans.answers) ? trans.answers.map(toAnswer) : [];
  return {
    content: String(trans.content ?? ''),
    answers,
    explanation: typeof trans.explanation === 'string' && trans.explanation.length > 0
      ? trans.explanation
      : undefined,
    audioKey: typeof trans.audioKey === 'string' && trans.audioKey.length > 0
      ? trans.audioKey
      : undefined,
    audioPresignedUrl: typeof trans.audioPresignedUrl === 'string' && trans.audioPresignedUrl.length > 0
      ? trans.audioPresignedUrl
      : undefined,
    audioMissing: trans.audioMissing === true,
  };
}

/**
 * Chuẩn hoá QuestionDocument (BE trả về) sang domain Question.
 * - `id` lấy từ virtual `id` (Mongoose đã setup), fallback `_id`.
 * - `translations` giữ nguyên cấu trúc để UI tự resolve theo locale.
 */
function toQuestion(doc: Record<string, unknown>): Question {
  const id = (doc.id as string | undefined) ?? (doc._id as string | undefined) ?? '';
  const rawTranslations = (doc.translations as Record<string, unknown> | undefined) ?? {};
  const translations: Record<string, QuestionTranslation> = {};
  for (const [lang, raw] of Object.entries(rawTranslations)) {
    translations[lang] = toTranslation(raw);
  }
  return {
    id,
    topicNumber: Number(doc.topicNumber ?? 0),
    category: String(doc.category ?? ''),
    status: String(doc.status ?? ''),
    correctAnswerId: String(doc.correctAnswerId ?? ''),
    translations,
    createdAt: (doc.createdAt as string | undefined) ?? undefined,
    updatedAt: (doc.updatedAt as string | undefined) ?? undefined,
  };
}

function toQuestionList(payload: unknown): Question[] {
  if (!Array.isArray(payload))
    return [];
  return payload.map(item => toQuestion(item as Record<string, unknown>));
}

function buildPracticeQuery(query: QueryPracticeQuestionDto): Record<string, string> {
  const params: Record<string, string> = {};
  if (Number.isInteger(query.limit))
    params.limit = String(query.limit);
  if (query.lang)
    params.lang = query.lang;
  return params;
}

export const questionApi: QuestionApi = {
  getPracticeByTopicNumber(query, config) {
    const params = buildPracticeQuery(query);
    const url = `${QUESTION_BASE_PATH}/practice/topic/${encodeURIComponent(String(query.topicNumber))}`;
    logCallStart('GET', url, { params });
    return getAuthHttpClient()
      .get<ApiEnvelope<unknown[]>>(url, {
        ...config,
        params,
      } as AxiosRequestConfig)
      .then((res) => {
        const list = toQuestionList(res.data.data);
        logCallOk('GET', url, { count: list.length });
        return list;
      })
      .catch((err) => {
        logCallErr('GET', url, err);
        throw err;
      });
  },

  getById(id, lang, config) {
    const url = `${QUESTION_BASE_PATH}/${encodeURIComponent(id)}`;
    const params: Record<string, string> = {};
    if (lang)
      params.lang = lang;
    logCallStart('GET', url, { params });
    return getAuthHttpClient()
      .get<ApiEnvelope<unknown>>(url, { ...config, params } as AxiosRequestConfig)
      .then((res) => {
        const q = toQuestion((res.data.data ?? {}) as Record<string, unknown>);
        logCallOk('GET', url, { id: q.id });
        return q;
      })
      .catch((err) => {
        logCallErr('GET', url, err);
        throw err;
      });
  },

  getByIds(ids, lang, config) {
    const uniqueIds = Array.from(new Set(ids.filter(Boolean)));
    logCallStart('GET-many', QUESTION_BASE_PATH, { count: uniqueIds.length, lang });
    return Promise.all(
      uniqueIds.map(id =>
        questionApi
          .getById(id, lang, config)
          .then(q => q)
          .catch((err) => {
            questionLog.warn(SCOPE, 'GET byId failed', { id, err: String(err) });
            return null;
          }),
      ),
    ).then((list) => {
      logCallOk('GET-many', QUESTION_BASE_PATH, { count: list.filter(Boolean).length });
      return list;
    });
  },
};
