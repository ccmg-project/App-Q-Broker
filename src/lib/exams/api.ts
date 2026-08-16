// Pure HTTP transport cho exam endpoints.
// Không transform nghiệp vụ, không gọi store - queries.ts làm việc đó.
//
// Mapping DTO → domain cho Question/Exam/Result ở đây để giữ đúng pattern của mini-app:
// - `displayOrder` BE trả ngẫu nhiên → giữ nguyên để UI tôn trọng.
// - Câu trả lời collapse về chữ A/B/C/D uppercase.

import type { AxiosRequestConfig } from 'axios';

import type {
  ApiEnvelope,
  Exam,
  ExamCategoryValue,
  ExamHistory,
  ExamHistoryDetailData,
  ExamHistoryStatistics,
  ExamListItem,
  ExamQuestion,
  ExamResult,
  ExamSubmission,
} from './types';

import type { ApiConfig } from '@/lib/auth/client';
import { isAxiosError } from 'axios';
import { randomUUID } from 'expo-crypto';

import { getAuthHttpClient } from '@/lib/auth/client';
import { toExamError } from './errors';
import { examLog } from './logger';

export type ExamApi = {
  /** GET /v1/exams - Lấy danh sách đề thi có sẵn. */
  getList: (opts?: { courseId?: string; config?: ApiConfig }) => Promise<ExamListItem[]>;
  /**
   * GET /v1/exams/:id - Lấy chi tiết đề thi + danh sách câu hỏi đã được giải mã theo locale.
   * BE sẽ decode i18n dựa trên query `lang` (mặc định 'vi').
   */
  getDetail: (id: string, opts?: { courseId?: string; lang?: string; config?: ApiConfig }) => Promise<Exam | null>;
  /** POST /v1/exams/:id/submit - Nộp bài thi và chấm điểm. */
  submit: (
    payload: ExamSubmission,
    opts?: { userId?: string; courseId?: string; lang?: string; config?: ApiConfig },
  ) => Promise<ExamResult>;
  /** GET /v1/exams/statistics - Thống kê kết quả thi của user hiện tại. */
  getHistoryStatistics: (config?: ApiConfig) => Promise<ExamHistoryStatistics>;
  /** GET /v1/exams/:examId/history - Lịch sử thi theo một đề cụ thể. */
  getHistoryByExam: (examId: string, config?: ApiConfig) => Promise<unknown[]>;
  /** GET /v1/users/me/exam-history - Danh sách lịch sử thi gần đây. */
  getHistoryList: (config?: ApiConfig) => Promise<ExamHistory[]>;
  /** GET /v1/exams/history/:historyId - Chi tiết lần thi cụ thể. */
  getHistoryDetail: (historyId: string, config?: ApiConfig) => Promise<ExamHistoryDetailData | null>;
  /** Prefetch helper - fire-and-forget warm cache. */
  prefetchDetail: (id: string, opts?: { courseId?: string; config?: ApiConfig }) => void;
  /** GET /v1/users/me/exam-history - Tập ID các đề đã hoàn thành. */
  getCompletedExamIds: (config?: ApiConfig) => Promise<Set<string>>;

  // Custom exam (đề thi tự luyện random theo category)
  /** POST /v1/custom-exams - Tạo đề thi tự luyện. */
  createCustomExam: (opts: { category: ExamCategoryValue; name?: string; lang?: string; config?: ApiConfig }) => Promise<Exam>;
  /** DELETE /v1/custom-exams - Hủy đề thi đang làm dở. */
  deleteCustomExam: (opts?: { category?: ExamCategoryValue; config?: ApiConfig }) => Promise<unknown>;
  /** POST /v1/custom-exams/submit - Nộp bài tự luyện. */
  submitCustomExam: (
    payload: Record<string, unknown>,
    opts?: { lang?: string; config?: ApiConfig },
  ) => Promise<ExamResult>;
};

const SCOPE = 'api';
const EXAM_BASE = '/v1/exams';
const CUSTOM_EXAM_BASE = '/v1/custom-exams';

function logCallStart(method: string, url: string, fields: Record<string, unknown> = {}) {
  examLog.debug(SCOPE, `${method} ${url} → request`, fields);
}

function logCallOk(method: string, url: string, fields: Record<string, unknown> = {}) {
  examLog.debug(SCOPE, `${method} ${url} ← ok`, fields);
}

function logCallErr(method: string, url: string, err: unknown) {
  examLog.warn(SCOPE, `${method} ${url} ← fail`, {
    status: (err as { response?: { status?: number } })?.response?.status,
    code: (err as { code?: string })?.code,
    name: err instanceof Error ? err.name : undefined,
  });
}

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

/**
 * Tách audio + isCorrect từ option thô của BE.
 * - key uppercase (A/B/C/D) để khớp với UI.
 * - audioKey/audioPresignedUrl được giữ nguyên cho UI phát trực tiếp.
 */
function normalizeOption(raw: Record<string, unknown>): {
  key: string;
  text: string;
  isCorrect: boolean;
  audioKey?: string;
  audioPresignedUrl?: string;
} {
  const rawKey = asString(raw.id ?? raw.key);
  const key = rawKey ? rawKey.toUpperCase() : '';
  const audioKey = typeof raw.audioKey === 'string' && raw.audioKey.length > 0
    ? raw.audioKey
    : undefined;
  const audioPresignedUrl = typeof raw.audioPresignedUrl === 'string' && raw.audioPresignedUrl.length > 0
    ? raw.audioPresignedUrl
    : undefined;
  return {
    key,
    text: asString(raw.text),
    isCorrect: raw.isCorrect === true,
    audioKey,
    audioPresignedUrl,
  };
}

/**
 * Chuẩn hoá một câu hỏi sang ExamQuestion.
 * - BE schema hiện tại wrap content/answers/explanation trong `translations[lang]`.
 * - Một số endpoint cũ có thể trả content/options ở root → fallback để tương thích ngược.
 * - `displayOrder` random hoá mỗi lượt → giữ nguyên; nếu thiếu thì shuffle A-D.
 * - Correct answer: ưu tiên `correctAnswerId` ở root, fallback `opt.isCorrect === true`.
 */
function toExamQuestion(qItem: Record<string, unknown>): ExamQuestion | null {
  const raw = (qItem.questionId as Record<string, unknown> | undefined) ?? qItem;
  const id = asString(raw._id ?? raw.id);
  if (!id)
    return null;

  // --- Unwrap translation layer (BE schema mới) ---
  const translations = raw.translations as Record<string, Record<string, unknown>> | undefined;
  const translation = translations
    ? (translations.vi
      ?? translations.en
      ?? Object.values(translations)[0])
    : undefined;

  const contentSource = translation ?? raw;

  const rawAnswers = asArray<Record<string, unknown>>(
    (translation?.answers as unknown[] | undefined) ?? raw.options ?? qItem.options,
  );

  const correctAnswerId = asString(raw.correctAnswerId ?? raw.correctIndex).toUpperCase();

  const answers: Record<string, string> = {};
  const optionAudioKeys: Record<string, string> = {};
  const optionAudioUrls: Record<string, string> = {};
  let correctIndex = '';
  rawAnswers.forEach((opt) => {
    const normalized = normalizeOption(opt);
    if (!normalized.key)
      return;
    answers[normalized.key] = normalized.text;
    if (normalized.audioKey)
      optionAudioKeys[normalized.key] = normalized.audioKey;
    if (normalized.audioPresignedUrl)
      optionAudioUrls[normalized.key] = normalized.audioPresignedUrl;
    // Ưu tiên so khớp với correctAnswerId; fallback cờ isCorrect.
    if (correctAnswerId && normalized.key === correctAnswerId)
      correctIndex = normalized.key;
    else if (!correctAnswerId && normalized.isCorrect)
      correctIndex = normalized.key;
  });

  const order = asNumber(qItem.order, 0) || undefined;

  const displayOrder = asArray<string>(qItem.displayOrder).length > 0
    ? asArray<string>(qItem.displayOrder).map(s => s.toUpperCase())
    : ['A', 'B', 'C', 'D'].sort(() => Math.random() - 0.5);

  return {
    id,
    order,
    content: asString(contentSource.content),
    answers: {
      A: answers.A ?? '',
      B: answers.B ?? '',
      C: answers.C ?? '',
      D: answers.D ?? '',
    },
    correctIndex,
    explanation: asString(contentSource.explanation) || undefined,
    audioKey: asString(contentSource.audioKey) || undefined,
    audioUrl: asString(contentSource.audioUrl ?? contentSource.audioPresignedUrl) || undefined,
    optionAudioKeys: Object.keys(optionAudioKeys).length > 0 ? optionAudioKeys : undefined,
    optionAudioUrls: Object.keys(optionAudioUrls).length > 0 ? optionAudioUrls : undefined,
    audioPresignedUrl: asString(contentSource.audioPresignedUrl) || undefined,
    displayOrder,
  };
}

function toExam(raw: Record<string, unknown>, courseId: string): Exam {
  const id = asString(raw._id ?? raw.id);
  const rawQuestions = asArray<Record<string, unknown>>(raw.questions);
  const questions: Record<string, ExamQuestion> = {};
  rawQuestions.forEach((qItem) => {
    const q = toExamQuestion(qItem);
    if (q)
      questions[q.id] = q;
  });
  // BE trả `time` theo phút → convert sang giây.
  const durationMinutes = asNumber(raw.time, 0);
  return {
    id,
    name: asString(raw.name),
    courseId,
    questions,
    durationSeconds: durationMinutes > 0 ? durationMinutes * 60 : asNumber(raw.durationSeconds, 0),
    category: (asString(raw.category) || undefined) as ExamCategoryValue | undefined,
  };
}

function toExamList(payload: unknown, courseId: string): ExamListItem[] {
  return asArray<Record<string, unknown>>(payload).map((exam) => {
    const questions = asArray<Record<string, unknown>>(exam.questions);
    return {
      id: asString(exam._id ?? exam.id),
      name: asString(exam.name),
      courseId: courseId || 'default-course',
      questionCount: questions.length,
      durationSeconds: asNumber(exam.time, 0) * 60,
      isCompleted: false,
      category: (asString(exam.category) || 'CO_SO') as ExamCategoryValue,
    };
  });
}

function toExamHistoryList(payload: unknown): ExamHistory[] {
  return asArray<Record<string, unknown>>(payload).map((item) => {
    const examIdRaw = item.examId;
    const examObj = (typeof examIdRaw === 'object' && examIdRaw !== null)
      ? (examIdRaw as Record<string, unknown>)
      : null;
    const examId = examObj ? asString(examObj._id) : asString(examIdRaw);
    const examName = asString(item.examName) || (examObj ? asString(examObj.name) : 'Đề thi') || 'Đề thi';

    const totalQuestions = asNumber(item.totalQuestions, 0);
    const correctCount = asNumber(item.correctCount ?? item.correctQuestions, 0);
    const percentage = totalQuestions > 0
      ? Math.round((correctCount / totalQuestions) * 100)
      : asNumber(item.score, 0);

    const createdAtRaw = item.submissionTime ?? item.submittedAt ?? item.createdAt;
    const createdAt = createdAtRaw ? new Date(asString(createdAtRaw)).toISOString() : new Date().toISOString();

    return {
      id: asString(item.id ?? item._id),
      examId,
      examName,
      courseId: 'default',
      userId: asString(item.userId),
      result: {
        examId,
        score: asNumber(item.score, 0),
        totalQuestions,
        correctCount,
        correctQuestions: correctCount,
        percentage,
        answers: [],
      },
      createdAt,
    };
  });
}

/**
 * Retry submit với exponential backoff khi BE trả 5xx (lỗi hệ thống không xác định như
 * Mongo transaction không khả dụng trên standalone, BE crash tạm thời...).
 * - Tối đa 3 lần retry (tổng 4 lần gọi) để cân bằng giữa recovery và UX.
 * - Backoff: 800ms → 1.6s → 3.2s (doubling) - đủ thời gian cho BE recover từ temporary outage.
 * - Không retry khi request đã bị cancel (signal aborted) hoặc lỗi 4xx (client-side).
 * - Caller dùng cùng `Idempotency-Key` cho mọi lần gọi để BE dedupe.
 */
const SUBMIT_MAX_RETRIES = 3;
const SUBMIT_BASE_DELAY_MS = 800;

async function submitWithRetry<T>(
  send: () => Promise<T>,
  url: string,
  signal: AbortSignal | undefined,
): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= SUBMIT_MAX_RETRIES; attempt++) {
    try {
      return await send();
    }
    catch (err) {
      lastErr = err;
      if (signal?.aborted)
        throw err;
      if (!isRetryableServerError(err)) {
        throw err;
      }
      if (attempt >= SUBMIT_MAX_RETRIES) {
        console.warn('[exam]:api', 'POST', url, `→ exhausted ${SUBMIT_MAX_RETRIES} retries after 5xx`);
        throw err;
      }
      const delayMs = SUBMIT_BASE_DELAY_MS * 2 ** attempt;
      console.warn('[exam]:api', 'POST', url, `→ retry ${attempt + 1}/${SUBMIT_MAX_RETRIES} after ${delayMs}ms`);
      await new Promise<void>((resolve) => {
        const t = setTimeout(resolve, delayMs);
        signal?.addEventListener('abort', () => {
          clearTimeout(t);
          resolve();
        }, { once: true });
      });
      if (signal?.aborted)
        throw err;
    }
  }
  throw lastErr;
}

function isRetryableServerError(err: unknown): boolean {
  if (!isAxiosError(err))
    return false;
  const status = err.response?.status;
  return typeof status === 'number' && status >= 500 && status < 600;
}

export const examApi: ExamApi = {
  getList(opts) {
    const url = EXAM_BASE;
    const courseId = opts?.courseId ?? 'default-course';
    const config = opts?.config;
    logCallStart('GET', url);
    return getAuthHttpClient()
      .get<ApiEnvelope<unknown[]>>(url, config)
      .then((res) => {
        const list = toExamList(res.data.data, courseId);
        logCallOk('GET', url, { count: list.length });
        return list;
      })
      .catch((err) => {
        logCallErr('GET', url, err);
        throw toExamError(err);
      });
  },

  getDetail(id, opts) {
    const url = `${EXAM_BASE}/${encodeURIComponent(id)}`;
    const courseId = opts?.courseId ?? 'default-course';
    const lang = opts?.lang;
    const config = opts?.config;
    const params: Record<string, string> = {};
    if (lang)
      params.lang = lang;
    logCallStart('GET', url, { params });
    return getAuthHttpClient()
      .get<ApiEnvelope<Record<string, unknown>>>(url, {
        ...config,
        params,
      } as AxiosRequestConfig)
      .then((res) => {
        const raw = res.data.data ?? null;
        if (!raw) {
          logCallOk('GET', url, { found: false });
          return null;
        }
        const exam = toExam(raw, courseId);
        logCallOk('GET', url, { id: exam.id, qCount: Object.keys(exam.questions).length });
        return exam;
      })
      .catch((err) => {
        logCallErr('GET', url, err);
        throw toExamError(err);
      });
  },

  submit(payload, opts) {
    const url = `${EXAM_BASE}/${encodeURIComponent(payload.examId)}/submit`;
    const lang = opts?.lang;
    const config = opts?.config;
    logCallStart('POST', url, { id: payload.examId, qCount: payload.totalQuestions });
    const submitData = {
      correctCount: payload.correctCount,
      totalQuestions: payload.totalQuestions,
      timeTakenSeconds: payload.timeTakenSeconds,
      userAnswers: payload.userAnswers,
      startedAt: payload.startedAt,
      submittedAt: payload.submittedAt || new Date().toISOString(),
      questionOrder: payload.questionOrder,
    };
    const idempotencyKey = randomUUID();
    const params: Record<string, string> = {};
    if (lang)
      params.lang = lang;
    return getAuthHttpClient()
      .post<ApiEnvelope<ExamResult>>(url, submitData, {
        ...config,
        params,
        headers: {
          ...((config?.signal ? {} : {}) as Record<string, string>),
          'Idempotency-Key': idempotencyKey,
        },
      } as AxiosRequestConfig)
      .then((res) => {
        logCallOk('POST', url, { id: payload.examId });
        return res.data.data;
      })
      .catch((err) => {
        logCallErr('POST', url, err);
        throw toExamError(err);
      });
  },

  getHistoryStatistics(config) {
    const url = `${EXAM_BASE}/statistics`;
    logCallStart('GET', url);
    return getAuthHttpClient()
      .get<ApiEnvelope<ExamHistoryStatistics>>(url, config)
      .then((res) => {
        const data = res.data.data ?? { totalExams: 0, averageScore: 0, passRate: 0 };
        logCallOk('GET', url, data);
        return data;
      })
      .catch((err) => {
        logCallErr('GET', url, err);
        return { totalExams: 0, averageScore: 0, passRate: 0 } as ExamHistoryStatistics;
      });
  },

  getHistoryByExam(examId, config) {
    const url = `${EXAM_BASE}/${encodeURIComponent(examId)}/history`;
    logCallStart('GET', url);
    return getAuthHttpClient()
      .get<ApiEnvelope<unknown[]>>(url, config)
      .then((res) => {
        const list = asArray<unknown>(res.data.data);
        logCallOk('GET', url, { count: list.length });
        return list;
      })
      .catch((err) => {
        logCallErr('GET', url, err);
        return [];
      });
  },

  getHistoryList(config) {
    const url = '/v1/users/me/exam-history';
    logCallStart('GET', url);
    return getAuthHttpClient()
      .get<ApiEnvelope<unknown[]>>(url, config)
      .then((res) => {
        const list = toExamHistoryList(res.data.data);
        logCallOk('GET', url, { count: list.length });
        return list;
      })
      .catch((err) => {
        logCallErr('GET', url, err);
        return [];
      });
  },

  getHistoryDetail(historyId, config) {
    const url = `${EXAM_BASE}/history/${encodeURIComponent(historyId)}`;
    logCallStart('GET', url);
    return getAuthHttpClient()
      .get<ApiEnvelope<ExamHistoryDetailData>>(url, config)
      .then((res) => {
        const data = res.data.data ?? null;
        logCallOk('GET', url, { found: Boolean(data) });
        return data;
      })
      .catch((err) => {
        logCallErr('GET', url, err);
        return null;
      });
  },

  prefetchDetail(id, opts) {
    // Fire-and-forget: chỉ warm cache, không cần xử lý lỗi.
    examApi.getDetail(id, opts).catch(() => {});
  },

  async getCompletedExamIds(config) {
    try {
      const list = await examApi.getHistoryList(config);
      const ids = new Set<string>();
      list.forEach((h) => {
        if (h.examId)
          ids.add(h.examId);
      });
      examLog.debug(SCOPE, 'completed-exam-ids', { count: ids.size });
      return ids;
    }
    catch {
      return new Set();
    }
  },

  createCustomExam(opts) {
    const { category, name, lang, config } = opts;
    const url = CUSTOM_EXAM_BASE;
    const params: Record<string, string> = {};
    if (lang)
      params.lang = lang;
    logCallStart('POST', url, { category, hasName: Boolean(name) });
    return getAuthHttpClient()
      .post<ApiEnvelope<Record<string, unknown>>>(url, { category, name }, {
        ...config,
        params,
      } as AxiosRequestConfig)
      .then((res) => {
        const exam = toExam(res.data.data ?? {}, 'custom-exam');
        logCallOk('POST', url, { id: exam.id });
        return exam;
      })
      .catch((err) => {
        logCallErr('POST', url, err);
        throw toExamError(err);
      });
  },

  deleteCustomExam(opts) {
    const { category, config } = opts ?? {};
    const url = CUSTOM_EXAM_BASE;
    const params: Record<string, string> = {};
    if (category)
      params.category = category;
    logCallStart('DELETE', url, { category });
    return getAuthHttpClient()
      .delete<ApiEnvelope<unknown>>(url, {
        ...config,
        params,
      } as AxiosRequestConfig)
      .then((res) => {
        logCallOk('DELETE', url, { category });
        return res.data.data;
      })
      .catch((err) => {
        logCallErr('DELETE', url, err);
        throw toExamError(err);
      });
  },

  submitCustomExam(payload, opts) {
    const { lang, config } = opts ?? {};
    const url = `${CUSTOM_EXAM_BASE}/submit`;
    const params: Record<string, string> = {};
    if (lang)
      params.lang = lang;
    const p = payload as Record<string, unknown>;
    const qCount = asArray<unknown>(p.questionOrder).length || asNumber(p.totalQuestions, 0);
    logCallStart('POST', url, { qCount });
    // Cùng idempotencyKey cho mọi lần retry để BE có thể dedupe.
    const idempotencyKey = randomUUID();
    return submitWithRetry(
      () => getAuthHttpClient()
        .post<ApiEnvelope<ExamResult>>(url, payload, {
          ...config,
          params,
          headers: {
            ...((config?.signal ? {} : {}) as Record<string, string>),
            'Idempotency-Key': idempotencyKey,
          },
        } as AxiosRequestConfig)
        .then((res) => {
          logCallOk('POST', url, {});
          return res.data.data;
        }),
      url,
      config?.signal,
    ).catch((err) => {
      logCallErr('POST', url, err);
      throw toExamError(err);
    });
  },
};
