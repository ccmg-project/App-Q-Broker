// Error mapping cho essay module.
// Kế thừa triết lý BannerError/AuthError: chuẩn hoá axios error thành domain error
// có code ổn định để UI dễ phân nhánh theo use case.

import type { AxiosError } from 'axios';

export const EssayErrorCode = {
  InvalidRequest: 'invalid_request',
  NotFound: 'not_found',
  Conflict: 'conflict', // trùng nội dung câu tự luận
  Forbidden: 'forbidden',
  Unauthorized: 'unauthorized',
  RateLimited: 'rate_limited',
  Server: 'server_error',
  Network: 'network_error',
  Timeout: 'timeout_error',
  Unknown: 'unknown_error',
} as const;

export type EssayErrorCodeValue = (typeof EssayErrorCode)[keyof typeof EssayErrorCode];

type ApiErrorBody = {
  code?: string;
  message?: string | string[];
};

export class EssayError extends Error {
  readonly code: EssayErrorCodeValue;
  readonly status?: number;
  readonly cause?: unknown;

  constructor(
    code: EssayErrorCodeValue,
    message: string,
    options: { status?: number; cause?: unknown } = {},
  ) {
    super(message);
    this.name = 'EssayError';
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

export function toEssayError(error: unknown): EssayError {
  if (error instanceof EssayError) {
    return error;
  }

  if (error && typeof error === 'object' && 'isAxiosError' in error) {
    const axiosError = error as AxiosError<ApiErrorBody>;
    const status = axiosError.response?.status;
    const serverMessage = pickMessage(axiosError.response?.data);

    if (axiosError.code === 'ECONNABORTED') {
      return new EssayError(
        EssayErrorCode.Timeout,
        serverMessage ?? 'Yêu cầu đã hết thạm giờ, vui lòng thử lại.',
        { cause: error },
      );
    }

    if (!axiosError.response) {
      return new EssayError(
        EssayErrorCode.Network,
        serverMessage ?? 'Mất kết nối mạng, vui lòng kiểm tra và thử lại.',
        { cause: error },
      );
    }

    if (status === 400 || status === 422) {
      return new EssayError(
        EssayErrorCode.InvalidRequest,
        serverMessage ?? 'Thông tin bài luận gửi đi không hợp lệ.',
        { status, cause: error },
      );
    }

    if (status === 401) {
      return new EssayError(
        EssayErrorCode.Unauthorized,
        serverMessage ?? 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.',
        { status, cause: error },
      );
    }

    if (status === 403) {
      return new EssayError(
        EssayErrorCode.Forbidden,
        serverMessage ?? 'Bạn không có quyền thực hiện thao tác này.',
        { status, cause: error },
      );
    }

    if (status === 404) {
      return new EssayError(
        EssayErrorCode.NotFound,
        serverMessage ?? 'Không tìm thấy bài luận.',
        { status, cause: error },
      );
    }

    if (status === 409) {
      return new EssayError(
        EssayErrorCode.Conflict,
        serverMessage ?? 'Câu hỏi tự luận này đã tồn tại.',
        { status, cause: error },
      );
    }

    if (status === 429) {
      return new EssayError(
        EssayErrorCode.RateLimited,
        serverMessage ?? 'Bạn đã thử quá nhiều lần, vui lòng chờ một chút.',
        { status, cause: error },
      );
    }

    if (status && status >= 500) {
      return new EssayError(
        EssayErrorCode.Server,
        serverMessage ?? 'Máy chủ đang gặp sự cố, vui lòng thử lại sau.',
        { status, cause: error },
      );
    }

    return new EssayError(
      EssayErrorCode.Unknown,
      serverMessage ?? (error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.'),
      { status, cause: error },
    );
  }

  return new EssayError(
    EssayErrorCode.Unknown,
    error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.',
    { cause: error },
  );
}
