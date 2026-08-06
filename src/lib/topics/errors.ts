// Error mapping cho topics module.
// Kế thuyết lý của BannerError: chuẩn hoá axios error thành domain error
// có code ổn định để UI dễ phân nhánh.

import type { AxiosError } from 'axios';

export const TopicErrorCode = {
  InvalidRequest: 'invalid_request',
  NotFound: 'not_found',
  Forbidden: 'forbidden',
  Unauthorized: 'unauthorized',
  RateLimited: 'rate_limited',
  Server: 'server_error',
  Network: 'network_error',
  Timeout: 'timeout_error',
  Unknown: 'unknown_error',
} as const;

export type TopicErrorCodeValue = (typeof TopicErrorCode)[keyof typeof TopicErrorCode];

type ApiErrorBody = {
  code?: string;
  message?: string | string[];
};

export class TopicError extends Error {
  readonly code: TopicErrorCodeValue;
  readonly status?: number;
  readonly cause?: unknown;

  constructor(
    code: TopicErrorCodeValue,
    message: string,
    options: { status?: number; cause?: unknown } = {},
  ) {
    super(message);
    this.name = 'TopicError';
    this.code = code;
    this.status = options.status;
    this.cause = options.cause;
  }
}

function pickMessage(body: ApiErrorBody | undefined): string | undefined {
  if (!body?.message)
    return undefined;
  if (Array.isArray(body.message))
    return body.message.join('; ');
  return body.message;
}

export function toTopicError(error: unknown): TopicError {
  if (error instanceof TopicError) {
    return error;
  }

  if (error && typeof error === 'object' && 'isAxiosError' in error) {
    const axiosError = error as AxiosError<ApiErrorBody>;
    const status = axiosError.response?.status;
    const body = axiosError.response?.data;
    const serverMessage = pickMessage(body);

    if (axiosError.code === 'ECONNABORTED') {
      return new TopicError(
        TopicErrorCode.Timeout,
        serverMessage ?? 'Yêu cầu đã hết thời gian, vui lòng thử lại.',
        { cause: error },
      );
    }

    if (!axiosError.response) {
      return new TopicError(
        TopicErrorCode.Network,
        serverMessage ?? 'Mất kết nối mạng, vui lòng kiểm tra và thử lại.',
        { cause: error },
      );
    }

    if (status === 400) {
      return new TopicError(
        TopicErrorCode.InvalidRequest,
        serverMessage ?? 'Thông tin chuyên đề gửi đi không hợp lệ.',
        { status, cause: error },
      );
    }

    if (status === 401) {
      return new TopicError(
        TopicErrorCode.Unauthorized,
        serverMessage ?? 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.',
        { status, cause: error },
      );
    }

    if (status === 403) {
      return new TopicError(
        TopicErrorCode.Forbidden,
        serverMessage ?? 'Bạn không có quyền thực hiện thao tác này.',
        { status, cause: error },
      );
    }

    if (status === 404) {
      return new TopicError(
        TopicErrorCode.NotFound,
        serverMessage ?? 'Không tìm thấy chuyên đề.',
        { status, cause: error },
      );
    }

    if (status === 422) {
      return new TopicError(
        TopicErrorCode.InvalidRequest,
        serverMessage ?? 'Thông tin chuyên đề gửi đi không hợp lệ.',
        { status, cause: error },
      );
    }

    if (status === 429) {
      return new TopicError(
        TopicErrorCode.RateLimited,
        serverMessage ?? 'Bạn đã thử quá nhiều lần, vui lòng chờ một chút.',
        { status, cause: error },
      );
    }

    if (status && status >= 500) {
      return new TopicError(
        TopicErrorCode.Server,
        serverMessage ?? 'Máy chủ đang gặp sự cố, vui lòng thử lại sau.',
        { status, cause: error },
      );
    }

    return new TopicError(
      TopicErrorCode.Unknown,
      serverMessage ?? (error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.'),
      { status, cause: error },
    );
  }

  return new TopicError(
    TopicErrorCode.Unknown,
    error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.',
    { cause: error },
  );
}
