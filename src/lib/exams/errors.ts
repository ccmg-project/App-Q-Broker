// Error mapping cho exam module.
// Chuẩn hoá axios error thành domain error có code ổn định để UI dễ phân nhánh.

import type { AxiosError } from 'axios';

export const ExamErrorCode = {
  InvalidRequest: 'invalid_request',
  NotFound: 'not_found',
  Conflict: 'conflict',
  Forbidden: 'forbidden',
  Unauthorized: 'unauthorized',
  RateLimited: 'rate_limited',
  Server: 'server_error',
  Network: 'network_error',
  Timeout: 'timeout_error',
  Unknown: 'unknown_error',
} as const;

export type ExamErrorCodeValue = (typeof ExamErrorCode)[keyof typeof ExamErrorCode];

type ApiErrorBody = {
  code?: string;
  message?: string | string[];
};

export class ExamError extends Error {
  readonly code: ExamErrorCodeValue;
  readonly status?: number;
  readonly cause?: unknown;

  constructor(
    code: ExamErrorCodeValue,
    message: string,
    options: { status?: number; cause?: unknown } = {},
  ) {
    super(message);
    this.name = 'ExamError';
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

export function toExamError(error: unknown): ExamError {
  if (error instanceof ExamError) {
    return error;
  }

  if (error && typeof error === 'object' && 'isAxiosError' in error) {
    const axiosError = error as AxiosError<ApiErrorBody>;
    const status = axiosError.response?.status;
    const serverMessage = pickMessage(axiosError.response?.data);

    if (axiosError.code === 'ECONNABORTED') {
      return new ExamError(
        ExamErrorCode.Timeout,
        serverMessage ?? 'Yêu cầu đã hết thời gian, vui lòng thử lại.',
        { cause: error },
      );
    }

    if (!axiosError.response) {
      return new ExamError(
        ExamErrorCode.Network,
        serverMessage ?? 'Mất kết nối mạng, vui lòng kiểm tra và thử lại.',
        { cause: error },
      );
    }

    if (status === 400 || status === 422) {
      return new ExamError(
        ExamErrorCode.InvalidRequest,
        serverMessage ?? 'Thông tin đề thi gửi đi không hợp lệ.',
        { status, cause: error },
      );
    }

    if (status === 401) {
      return new ExamError(
        ExamErrorCode.Unauthorized,
        serverMessage ?? 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.',
        { status, cause: error },
      );
    }

    if (status === 403) {
      return new ExamError(
        ExamErrorCode.Forbidden,
        serverMessage ?? 'Bạn không có quyền thực hiện thao tác này.',
        { status, cause: error },
      );
    }

    if (status === 404) {
      return new ExamError(
        ExamErrorCode.NotFound,
        serverMessage ?? 'Không tìm thấy đề thi.',
        { status, cause: error },
      );
    }

    if (status === 409) {
      return new ExamError(
        ExamErrorCode.Conflict,
        serverMessage ?? 'Đã tồn tại bài làm đang thực hiện dở.',
        { status, cause: error },
      );
    }

    if (status === 429) {
      return new ExamError(
        ExamErrorCode.RateLimited,
        serverMessage ?? 'Bạn đã thử quá nhiều lần, vui lòng chờ một chút.',
        { status, cause: error },
      );
    }

    if (status && status >= 500) {
      return new ExamError(
        ExamErrorCode.Server,
        serverMessage ?? 'Máy chủ đang gặp sự cố, vui lòng thử lại sau.',
        { status, cause: error },
      );
    }

    return new ExamError(
      ExamErrorCode.Unknown,
      serverMessage ?? (error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.'),
      { status, cause: error },
    );
  }

  return new ExamError(
    ExamErrorCode.Unknown,
    error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.',
    { cause: error },
  );
}
