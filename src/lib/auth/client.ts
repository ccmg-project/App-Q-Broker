import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import type { ApiEnvelope, AuthResponseDto } from './types';

import axios from 'axios';
import { AuthError, AuthErrorCode, toAuthError } from './errors';
import { authStore, getAccessToken, getRefreshToken } from './store';

const DEFAULT_TIMEOUT_MS = 15_000;
const REFRESH_PATH = '/v1/auth/refresh-token';

export type ApiConfig = {
  signal?: AbortSignal;
  timeoutMs?: number;
};

type RetryableRequest = InternalAxiosRequestConfig & { _retry?: boolean };

// Module-level single-flight: nhiều request 401 đồng thời chỉ chạy 1 lần refresh.
let inflightRefresh: Promise<string | null> | null = null;
let cachedClient: AxiosInstance | null = null;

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
    return config;
  });

  instance.interceptors.response.use(
    response => response,
    async (error) => {
      const original = error.config as RetryableRequest | undefined;
      const status = error.response?.status;
      const isRefreshCall = original?.url?.includes(REFRESH_PATH);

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
      authStore.getState().clearSession();
      return null;
    }

    try {
      const { data } = await instance.post<ApiEnvelope<AuthResponseDto>>(
        REFRESH_PATH,
        { refreshToken },
        { timeout: DEFAULT_TIMEOUT_MS },
      );

      const next = data.data;
      authStore.getState().updateTokens({
        accessToken: next.accessToken,
        refreshToken: next.refreshToken,
        expiresIn: next.expiresIn,
      });
      return next.accessToken;
    }
    catch (error) {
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

  const EnvModule = require('env') as { default: { EXPO_PUBLIC_API_URL: string } };
  cachedClient = createAuthClient({ baseURL: EnvModule.default.EXPO_PUBLIC_API_URL });
  return cachedClient;
}
