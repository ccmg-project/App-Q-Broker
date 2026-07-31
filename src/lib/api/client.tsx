import type { AxiosError, AxiosRequestConfig } from 'axios';

import type { ApiEnvelope } from './types';
import axios from 'axios';
import Env from 'env';

import { clearAuthTokens, getAuthTokens } from '@/lib/auth/token';

export const client = axios.create({
  baseURL: Env.EXPO_PUBLIC_API_URL,
  timeout: 20_000,
  headers: { 'Content-Type': 'application/json' },
});

// BE đăng ký JwtAuthGuard toàn cục nên mọi request thiếu token đều trả 401.
client.interceptors.request.use((config) => {
  const accessToken = getAuthTokens()?.accessToken;
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

client.interceptors.response.use(
  response => response,
  (error: AxiosError<ApiEnvelope<null>>) => {
    // Token hết hạn hoặc bị blacklist → dọn để màn hình auth xử lý đăng nhập lại.
    if (error.response?.status === 401) {
      clearAuthTokens();
    }
    return Promise.reject(error);
  },
);

/**
 * Gọi API và bóc sẵn `data` khỏi envelope chuẩn của BE, để hook chỉ làm việc
 * với payload nghiệp vụ thay vì `response.data.data`.
 */
export async function request<T>(config: AxiosRequestConfig): Promise<T> {
  const response = await client.request<ApiEnvelope<T>>(config);
  return response.data.data;
}

/**
 * Lấy message lỗi do BE trả về (GlobalExceptionFilter luôn set `message`
 * là chuỗi tiếng Việt đã gộp sẵn các lỗi validation).
 */
export function getApiErrorMessage(
  error: unknown,
  fallback = 'Đã xảy ra lỗi, vui lòng thử lại.',
): string {
  const envelope = (error as AxiosError<ApiEnvelope<null>>)?.response?.data;
  const message = envelope?.message;
  return typeof message === 'string' && message.length > 0 ? message : fallback;
}
