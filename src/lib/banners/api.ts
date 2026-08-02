// Pure HTTP transport cho banner endpoints.
// Không transform DTO, không gọi store - queries.ts làm việc đó.
//
// Lưu ý: dùng authHttpClient cho mọi call.
// - Public endpoint `GET /v1/banners/active` không yêu cầu token nhưng
//   authHttpClient vẫn gắn bearer nếu có (không ảnh hưởng BE).
// - Các endpoint admin (create/update/delete/check-duplicate) yêu cầu auth,
//   nên dùng chung client để tận dụng single-flight refresh token.

import type { AxiosRequestConfig } from 'axios';
import type {
  ApiEnvelope,
  Banner,
  CheckDuplicateBannerDto,
  CheckDuplicateBannerResult,
  CreateBannerDto,
  QueryActiveBannerDto,
  QueryBannerDto,
  UpdateBannerDto,
} from './types';

import type { ApiConfig } from '@/lib/auth/client';
import { getAuthHttpClient } from '@/lib/auth/client';
import { bannerLog } from './logger';

// Banner upload payload - chấp nhận cả web File lẫn React Native blob
// (thường là object { uri, name, type } ép kiểu về Blob).
// BE chỉ quan tâm field `buffer` của multer, nên transport trung gian hoạt động được cả 2.
export type BannerImageFile = Blob | File;

export type UpdateBannerInput = {
  input: UpdateBannerDto;
  file?: BannerImageFile;
};

export type BannerApi = {
  getActive: (query?: QueryActiveBannerDto, config?: ApiConfig) => Promise<Banner[]>;
  getAll: (query?: QueryBannerDto, config?: ApiConfig) => Promise<Banner[]>;
  getById: (id: string, config?: ApiConfig) => Promise<Banner>;
  checkDuplicate: (
    input: CheckDuplicateBannerDto,
    config?: ApiConfig,
  ) => Promise<CheckDuplicateBannerResult>;
  create: (input: CreateBannerDto, file: BannerImageFile, config?: ApiConfig) => Promise<Banner>;
  update: (id: string, payload: UpdateBannerInput, config?: ApiConfig) => Promise<Banner>;
  remove: (id: string, config?: ApiConfig) => Promise<void>;
};

const SCOPE = 'api';

const BANNER_BASE_PATH = '/v1/banners';

function logCallStart(method: string, url: string, fields: Record<string, unknown> = {}) {
  bannerLog.debug(SCOPE, `${method} ${url} → request`, fields);
}

function logCallOk(method: string, url: string, fields: Record<string, unknown> = {}) {
  bannerLog.debug(SCOPE, `${method} ${url} ← ok`, fields);
}

function logCallErr(method: string, url: string, err: unknown) {
  const status = (err as { response?: { status?: number } })?.response?.status;
  const code = (err as { code?: string })?.code;
  bannerLog.warn(SCOPE, `${method} ${url} ← fail`, {
    status,
    code,
    name: err instanceof Error ? err.name : undefined,
  });
}

/**
 * Chuẩn hoá BannerDocument (BE trả về) sang domain Banner.
 * - `id` lấy từ virtual `id` (Mongoose đã setup).
 * - `effectiveStatus` chỉ là mirror, FE có thể tự tính lại nếu cần.
 */
function toBanner(doc: Record<string, unknown>): Banner {
  const id = (doc.id as string | undefined) ?? (doc._id as string | undefined) ?? '';
  return {
    id,
    title: String(doc.title ?? ''),
    description: String(doc.description ?? ''),
    linkUrl: String(doc.linkUrl ?? ''),
    imageUrl: String(doc.imageUrl ?? ''),
    status: (doc.status as Banner['status']) ?? 'active',
    order: Number(doc.order ?? 0),
    position: (doc.position as Banner['position']) ?? 'HOME',
    startDate: (doc.startDate as string | null) ?? null,
    endDate: (doc.endDate as string | null) ?? null,
    effectiveStatus: typeof doc.effectiveStatus === 'boolean' ? doc.effectiveStatus : undefined,
    createdAt: (doc.createdAt as string | undefined) ?? undefined,
    updatedAt: (doc.updatedAt as string | undefined) ?? undefined,
  };
}

function toBannerList(payload: unknown): Banner[] {
  if (!Array.isArray(payload))
    return [];
  return payload.map(item => toBanner(item as Record<string, unknown>));
}

function buildActiveQuery(query?: QueryActiveBannerDto): Record<string, string> {
  if (!query?.position)
    return {};
  return { position: query.position };
}

function buildAdminQuery(query?: QueryBannerDto): Record<string, string> {
  const params: Record<string, string> = {};
  if (query?.position)
    params.position = query.position;
  if (query?.status)
    params.status = query.status;
  return params;
}

// Transform danh sách field nullable sang string cho FormData.
// - null/undefined → key bị bỏ (BE hiểu là "không truyền").
// - Date → ISO string để khớp với class-validator IsDateString.
function normalizeFormValue(value: unknown): string | undefined {
  if (value === null || value === undefined)
    return undefined;
  if (value instanceof Date)
    return value.toISOString();
  if (typeof value === 'boolean')
    return value ? 'true' : 'false';
  if (typeof value === 'number' || typeof value === 'string')
    return String(value);
  return undefined;
}

function buildBannerFormData(input: Record<string, unknown>, file?: BannerImageFile): FormData {
  const form = new FormData();
  for (const [key, value] of Object.entries(input)) {
    const normalized = normalizeFormValue(value);
    if (normalized !== undefined) {
      form.append(key, normalized);
    }
  }
  if (file) {
    // RN FormData chấp nhận { uri, name, type } ép kiểu Blob.
    form.append('image', file as unknown as Blob);
  }
  return form;
}

export const bannerApi: BannerApi = {
  getActive(query, config) {
    const params = buildActiveQuery(query);
    logCallStart('GET', `${BANNER_BASE_PATH}/active`, { params });
    return getAuthHttpClient()
      .get<ApiEnvelope<unknown[]>>(`${BANNER_BASE_PATH}/active`, {
        ...config,
        params,
      } as AxiosRequestConfig)
      .then((res) => {
        const list = toBannerList(res.data.data);
        logCallOk('GET', `${BANNER_BASE_PATH}/active`, { count: list.length });
        return list;
      })
      .catch((err) => {
        logCallErr('GET', `${BANNER_BASE_PATH}/active`, err);
        throw err;
      });
  },

  getAll(query, config) {
    const params = buildAdminQuery(query);
    logCallStart('GET', BANNER_BASE_PATH, { params });
    return getAuthHttpClient()
      .get<ApiEnvelope<unknown[]>>(BANNER_BASE_PATH, {
        ...config,
        params,
      } as AxiosRequestConfig)
      .then((res) => {
        const list = toBannerList(res.data.data);
        logCallOk('GET', BANNER_BASE_PATH, { count: list.length });
        return list;
      })
      .catch((err) => {
        logCallErr('GET', BANNER_BASE_PATH, err);
        throw err;
      });
  },

  getById(id, config) {
    const url = `${BANNER_BASE_PATH}/${encodeURIComponent(id)}`;
    logCallStart('GET', url);
    return getAuthHttpClient()
      .get<ApiEnvelope<unknown>>(url, config)
      .then((res) => {
        const banner = toBanner((res.data.data ?? {}) as Record<string, unknown>);
        logCallOk('GET', url, { id: banner.id });
        return banner;
      })
      .catch((err) => {
        logCallErr('GET', url, err);
        throw err;
      });
  },

  checkDuplicate({ title, excludeId }, config) {
    const params: Record<string, string> = { title };
    if (excludeId)
      params.excludeId = excludeId;
    logCallStart('GET', `${BANNER_BASE_PATH}/check-duplicate`, { params });
    return getAuthHttpClient()
      .get<ApiEnvelope<CheckDuplicateBannerResult>>(
        `${BANNER_BASE_PATH}/check-duplicate`,
        { ...config, params } as AxiosRequestConfig,
      )
      .then((res) => {
        const result = res.data.data ?? { exists: false };
        logCallOk('GET', `${BANNER_BASE_PATH}/check-duplicate`, { exists: result.exists });
        return result;
      })
      .catch((err) => {
        logCallErr('GET', `${BANNER_BASE_PATH}/check-duplicate`, err);
        throw err;
      });
  },

  create(input, file, config) {
    const url = BANNER_BASE_PATH;
    logCallStart('POST', url, { fields: Object.keys(input), hasFile: Boolean(file) });
    const form = buildBannerFormData(input as Record<string, unknown>, file);
    return getAuthHttpClient()
      .post<ApiEnvelope<unknown>>(url, form, {
        ...config,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      } as AxiosRequestConfig)
      .then((res) => {
        const banner = toBanner((res.data.data ?? {}) as Record<string, unknown>);
        logCallOk('POST', url, { id: banner.id });
        return banner;
      })
      .catch((err) => {
        logCallErr('POST', url, err);
        throw err;
      });
  },

  update(id, payload, config) {
    const { input, file } = payload;
    const url = `${BANNER_BASE_PATH}/${encodeURIComponent(id)}`;
    logCallStart('PATCH', url, { fields: Object.keys(input), hasFile: Boolean(file) });
    const form = buildBannerFormData(input as Record<string, unknown>, file);
    return getAuthHttpClient()
      .patch<ApiEnvelope<unknown>>(url, form, {
        ...config,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      } as AxiosRequestConfig)
      .then((res) => {
        const banner = toBanner((res.data.data ?? {}) as Record<string, unknown>);
        logCallOk('PATCH', url, { id: banner.id });
        return banner;
      })
      .catch((err) => {
        logCallErr('PATCH', url, err);
        throw err;
      });
  },

  remove(id, config) {
    const url = `${BANNER_BASE_PATH}/${encodeURIComponent(id)}`;
    logCallStart('DELETE', url);
    return getAuthHttpClient()
      .delete<ApiEnvelope<null>>(url, config)
      .then(() => {
        logCallOk('DELETE', url);
      })
      .catch((err) => {
        logCallErr('DELETE', url, err);
        throw err;
      });
  },
};
