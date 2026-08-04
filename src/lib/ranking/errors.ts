// Error mapping cho ranking module.
// Kế thừa triết lý của AuthError/BannerError: chuẩn hoá axios error thành domain error
// có code ổn định để UI dễ phân nhánh.

import type { AxiosError } from 'axios';
import { rankingLog } from './logger';

export const RankingErrorCode = {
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

export type RankingErrorCodeValue = (typeof RankingErrorCode)[keyof typeof RankingErrorCode];

type ApiErrorBody = {
  code?: string;
  message?: string | string[];
  statusCode?: number;
};

export class RankingError extends Error {
  readonly code: RankingErrorCodeValue;
  readonly status?: number;
  readonly cause?: unknown;

  constructor(
    code: RankingErrorCodeValue,
    message: string,
    options: { status?: number; cause?: unknown } = {},
  ) {
    super(message);
    this.name = 'RankingError';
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

export function toRankingError(error: unknown): RankingError {
  if (error instanceof RankingError) {
    return error;
  }

  if (error && typeof error === 'object' && 'isAxiosError' in error) {
    const axiosError = error as AxiosError<ApiErrorBody>;
    const status = axiosError.response?.status;
    const body = axiosError.response?.data;
    const serverMessage = pickMessage(body);

    if (axiosError.code === 'ECONNABORTED') {
      return new RankingError(
        RankingErrorCode.Timeout,
        serverMessage ?? 'Yêu cầu đã hết thời gian, vui lòng thử lại.',
        { cause: error },
      );
    }

    if (!axiosError.response) {
      return new RankingError(
        RankingErrorCode.Network,
        serverMessage ?? 'Mất kết nối mạng, vui lòng kiểm tra và thử lại.',
        { cause: error },
      );
    }

    if (status === 400) {
      return new RankingError(
        RankingErrorCode.InvalidRequest,
        serverMessage ?? 'Thông tin yêu cầu không hợp lệ.',
        { status, cause: error },
      );
    }

    if (status === 401) {
      return new RankingError(
        RankingErrorCode.Unauthorized,
        serverMessage ?? 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.',
        { status, cause: error },
      );
    }

    if (status === 403) {
      return new RankingError(
        RankingErrorCode.Forbidden,
        serverMessage ?? 'Bạn không có quyền thực hiện thao tác này.',
        { status, cause: error },
      );
    }

    if (status === 404) {
      return new RankingError(
        RankingErrorCode.NotFound,
        serverMessage ?? 'Không tìm thấy thông tin xếp hạng.',
        { status, cause: error },
      );
    }

    if (status === 429) {
      return new RankingError(
        RankingErrorCode.RateLimited,
        serverMessage ?? 'Bạn đã thử quá nhiều lần, vui lòng chờ một chút.',
        { status, cause: error },
      );
    }

    if (status && status >= 500) {
      return new RankingError(
        RankingErrorCode.Server,
        serverMessage ?? 'Máy chủ đang gặp sự cố, vui lòng thử lại sau.',
        { status, cause: error },
      );
    }

    return new RankingError(
      RankingErrorCode.Unknown,
      serverMessage ?? (error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.'),
      { status, cause: error },
    );
  }

  const fallback = new RankingError(
    RankingErrorCode.Unknown,
    error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.',
    { cause: error },
  );
  rankingLog.warn('errors', `mapped → ${fallback.code}`, {
    name: error instanceof Error ? error.name : 'unknown',
  });
  return fallback;
}
