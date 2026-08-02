import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import type {
  ApiEnvelope,
  RefreshResponseDto,
} from './types';

import axios from 'axios';
import Env from 'env';

import { AuthError, AuthErrorCode, toAuthError } from './errors';
import { authLog } from './logger';
import { authStore, getAccessToken, getRefreshToken } from './store';

const DEFAULT_TIMEOUT_MS = 15_000;
const REFRESH_PATH = '/v1/auth/refresh-token';

export type ApiConfig = {
  signal?: AbortSignal;
};

type RetryableRequest = InternalAxiosRequestConfig & { _retry?: boolean };

// Module-level single-flight: nhiều request 401 đồng thời chỉ chạy 1 lần refresh.
let inflightRefresh: Promise<string | null> | null = null;
let cachedClient: AxiosInstance | null = null;

const SCOPE = 'client';

export function createAuthClient(options: { baseURL: string; timeoutMs?: number }): AxiosInstance {
  const instance = axios.create({
    baseURL: options.baseURL,
    timeout: options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
  });

  instance.interceptors.request.use((config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.set('Authorization', `Bearer ${token}`);
    }
    authLog.debug(SCOPE, 'request', {
      method: (config.method ?? 'get').toString().toUpperCase(),
      url: config.url,
      hasToken: Boolean(token),
    });
    return config;
  });

  instance.interceptors.response.use(
    (response) => {
      authLog.debug(SCOPE, 'response', {
        method: (response.config?.method ?? 'get').toString().toUpperCase(),
        url: response.config?.url,
        status: response.status,
      });
      return response;
    },
    async (error) => {
      const original = error.config as RetryableRequest | undefined;
      const status = error.response?.status;
      const isRefreshCall = original?.url?.includes(REFRESH_PATH);

      authLog.warn(SCOPE, 'response error', {
        method: (original?.method ?? 'get').toString().toUpperCase(),
        url: original?.url,
        status,
        isRefreshCall,
      });

      if (status !== 401 || !original || original._retry || isRefreshCall) {
        return Promise.reject(toAuthError(error));
      }

      original._retry = true;
      const accessToken = await runSingleFlightRefresh(instance);

      if (!accessToken) {
        return Promise.reject(toAuthError(error));
      }

      // Real axios sets headers as an AxiosHeaders instance with `.set()`,
      // but mocks/tests may provide a plain object. Handle both.
      const headers = original.headers as { set?: (name: string, value: string) => unknown } & Record<string, string>;
      if (typeof headers.set === 'function') {
        headers.set('Authorization', `Bearer ${accessToken}`);
      }
      else {
        headers.Authorization = `Bearer ${accessToken}`;
      }
      return instance(original);
    },
  );

  return instance;
}

async function runSingleFlightRefresh(instance: AxiosInstance): Promise<string | null> {
  if (inflightRefresh) {
    return inflightRefresh;
  }

  inflightRefresh = (async () => {
    const refreshToken = getRefreshToken();
    if (!refreshToken) {
      authLog.warn(SCOPE, 'refresh skipped: no refresh token in store');
      authStore.getState().clearSession();
      return null;
    }

    authLog.debug(SCOPE, 'refresh start', {
      refreshToken: authLog.maskToken(refreshToken),
    });

    try {
      const { data } = await instance.post<ApiEnvelope<RefreshResponseDto>>(
        REFRESH_PATH,
        { refreshToken },
        { timeout: DEFAULT_TIMEOUT_MS },
      );

      // BE trả về `data: { accessToken, refreshToken, expiresIn }` (xem auth.controller.ts).
      const next = data.data;
      if (!next?.accessToken || !next?.refreshToken) {
        throw new AuthError(AuthErrorCode.Unknown, 'Refresh response thiếu token', { cause: data });
      }

      authStore.getState().updateTokens({
        accessToken: next.accessToken,
        refreshToken: next.refreshToken,
        expiresIn: next.expiresIn,
      });
      authLog.debug(SCOPE, 'refresh ok', {
        accessToken: authLog.maskToken(next.accessToken),
        expiresIn: next.expiresIn,
      });
      return next.accessToken;
    }
    catch (error) {
      authLog.error(SCOPE, 'refresh failed', {
        status: (error as { response?: { status?: number } })?.response?.status,
        name: error instanceof Error ? error.name : undefined,
      });
      authStore.getState().clearSession();
      throw new AuthError(AuthErrorCode.SessionExpired, 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.', {
        status: 401,
        cause: error,
      });
    }
    finally {
      inflightRefresh = null;
    }
  })();

  try {
    return await inflightRefresh;
  }
  catch {
    return null;
  }
}

// Shared client for all auth endpoints - đảm bảm refresh chỉ chạy 1 lần cho mọi call.
// Lazy khởi tạo để tránh crash khi file được import trong test env không có 'env' module.
export function getAuthHttpClient(): AxiosInstance {
  if (cachedClient)
    return cachedClient;

  const baseURL = Env.EXPO_PUBLIC_API_URL;
  if (!baseURL) {
    authLog.error(SCOPE, 'EXPO_PUBLIC_API_URL is empty - check .env file');
    throw new Error('EXPO_PUBLIC_API_URL is empty. Kiểm tra file .env của app.');
  }
  authLog.info(SCOPE, 'init', { baseURL });
  cachedClient = createAuthClient({ baseURL });
  return cachedClient;
}
