import type { AxiosError } from 'axios';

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

    if (axiosError.code === 'ECONNABORTED') {
      return new AuthError(AuthErrorCode.Timeout, 'Yêu cầu đã hết thạm giờ, vui lòng thử lại.', { cause: error });
    }
    if (!axiosError.response) {
      return new AuthError(AuthErrorCode.Network, 'Mất kết nối mạng, vui lòng kiểm tra và thử lại.', { cause: error });
    }
    if (status === 401) {
      return new AuthError(AuthErrorCode.InvalidCredentials, bodyMessage ?? 'Email hoặc mật khẩu không đúng.', { status, cause: error });
    }
    if (status === 403) {
      return new AuthError(AuthErrorCode.Forbidden, bodyMessage ?? 'Bạn không có quyền thực hiện thao tác này.', { status, cause: error });
    }
    if (status === 404) {
      return new AuthError(AuthErrorCode.NotFound, bodyMessage ?? 'Không tìm thấy tài nguyên.', { status, cause: error });
    }
    if (status === 422) {
      return new AuthError(AuthErrorCode.InvalidRequest, bodyMessage ?? 'Thông tin gửi đi không hợp lệ.', { status, cause: error });
    }
    if (status === 429) {
      return new AuthError(AuthErrorCode.RateLimited, bodyMessage ?? 'Bạn đã thử quá nhiều lần, vui lòng chờ một chút.', { status, cause: error });
    }
    if (status && status >= 500) {
      return new AuthError(AuthErrorCode.Server, bodyMessage ?? 'Máy chủ đang gặp sự cố, vui lòng thử lại sau.', { status, cause: error });
    }
  }

  return new AuthError(
    AuthErrorCode.Unknown,
    error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.',
    { cause: error },
  );
}
