import type { AxiosError } from 'axios';
import { authLog } from './logger';

export const AuthErrorCode = {
  InvalidCredentials: 'invalid_credentials',
  InvalidRequest: 'invalid_request',
  RateLimited: 'rate_limited',
  SessionExpired: 'session_expired',
  Forbidden: 'forbidden',
  NotFound: 'not_found',
  Server: 'server_error',
  Network: 'network_error',
  Timeout: 'timeout_error',
  Unknown: 'unknown_error',
} as const;

export type AuthErrorCodeValue = (typeof AuthErrorCode)[keyof typeof AuthErrorCode];

type ApiErrorBody = { code?: string; message?: string };

export class AuthError extends Error {
  readonly code: AuthErrorCodeValue;
  readonly status?: number;
  readonly cause?: unknown;

  constructor(code: AuthErrorCodeValue, message: string, options: { status?: number; cause?: unknown } = {}) {
    super(message);
    this.name = 'AuthError';
    this.code = code;
    this.status = options.status;
    this.cause = options.cause;
  }
}

export function toAuthError(error: unknown): AuthError {
  // Giữ nguyên nếu đã là AuthError.
  if (error instanceof AuthError) {
    return error;
  }

  if (error && typeof error === 'object' && 'isAxiosError' in error) {
    const axiosError = error as AxiosError<ApiErrorBody>;
    const status = axiosError.response?.status;
    const bodyMessage = axiosError.response?.data?.message;
    const bodyCode = axiosError.response?.data?.code;

    let mapped: AuthError;
    if (axiosError.code === 'ECONNABORTED') {
      mapped = new AuthError(AuthErrorCode.Timeout, 'Yêu cầu đã hết thạm giờ, vui lòng thử lại.', { cause: error });
    }
    else if (!axiosError.response) {
      mapped = new AuthError(AuthErrorCode.Network, 'Mất kết nối mạng, vui lòng kiểm tra và thử lại.', { cause: error });
    }
    else if (status === 401) {
      mapped = new AuthError(AuthErrorCode.InvalidCredentials, bodyMessage ?? 'Email hoặc mật khẩu không đúng.', { status, cause: error });
    }
    else if (status === 403) {
      mapped = new AuthError(AuthErrorCode.Forbidden, bodyMessage ?? 'Bạn không có quyền thực hiện thao tác này.', { status, cause: error });
    }
    else if (status === 404) {
      mapped = new AuthError(AuthErrorCode.NotFound, bodyMessage ?? 'Không tìm thấy tài nguyên.', { status, cause: error });
    }
    else if (status === 422) {
      mapped = new AuthError(AuthErrorCode.InvalidRequest, bodyMessage ?? 'Thông tin gửi đi không hợp lệ.', { status, cause: error });
    }
    else if (status === 429) {
      mapped = new AuthError(AuthErrorCode.RateLimited, bodyMessage ?? 'Bạn đã thử quá nhiều lần, vui lòng chờ một chút.', { status, cause: error });
    }
    else if (status && status >= 500) {
      mapped = new AuthError(AuthErrorCode.Server, bodyMessage ?? 'Máy chủ đang gặp sự cố, vui lòng thử lại sau.', { status, cause: error });
    }
    else {
      mapped = new AuthError(
        AuthErrorCode.Unknown,
        bodyMessage ?? (error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.'),
        { status, cause: error },
      );
    }

    authLog.warn('errors', `mapped → ${mapped.code}`, {
      status,
      bodyCode,
      bodyMessage,
    });
    return mapped;
  }

  const fallback = new AuthError(
    AuthErrorCode.Unknown,
    error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.',
    { cause: error },
  );
  authLog.warn('errors', `mapped → ${fallback.code}`, {
    name: error instanceof Error ? error.name : 'unknown',
  });
  return fallback;
}
