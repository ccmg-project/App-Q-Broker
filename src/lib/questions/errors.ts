// Error mapping cho questions module.
// Kế thừa triết lý của BannerError/TopicError: chuẩn hoá axios error thành domain error
// có code ổn định để UI dễ phân nhánh.

import type { AxiosError } from 'axios';

export const QuestionErrorCode = {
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

export type QuestionErrorCodeValue = (typeof QuestionErrorCode)[keyof typeof QuestionErrorCode];

type ApiErrorBody = {
  code?: string;
  message?: string | string[];
};

export class QuestionError extends Error {
  readonly code: QuestionErrorCodeValue;
  readonly status?: number;
  readonly cause?: unknown;

  constructor(
    code: QuestionErrorCodeValue,
    message: string,
    options: { status?: number; cause?: unknown } = {},
  ) {
    super(message);
    this.name = 'QuestionError';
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

export function toQuestionError(error: unknown): QuestionError {
  if (error instanceof QuestionError) {
    return error;
  }

  if (error && typeof error === 'object' && 'isAxiosError' in error) {
    const axiosError = error as AxiosError<ApiErrorBody>;
    const status = axiosError.response?.status;
    const body = axiosError.response?.data;
    const serverMessage = pickMessage(body);

    if (axiosError.code === 'ECONNABORTED') {
      return new QuestionError(
        QuestionErrorCode.Timeout,
        serverMessage ?? 'Yêu cầu đã hết thời gian, vui lòng thử lại.',
        { cause: error },
      );
    }

    if (!axiosError.response) {
      return new QuestionError(
        QuestionErrorCode.Network,
        serverMessage ?? 'Mất kết nối mạng, vui lòng kiểm tra và thử lại.',
        { cause: error },
      );
    }

    if (status === 400) {
      return new QuestionError(
        QuestionErrorCode.InvalidRequest,
        serverMessage ?? 'Yêu cầu câu hỏi không hợp lệ.',
        { status, cause: error },
      );
    }

    if (status === 401) {
      return new QuestionError(
        QuestionErrorCode.Unauthorized,
        serverMessage ?? 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.',
        { status, cause: error },
      );
    }

    if (status === 403) {
      return new QuestionError(
        QuestionErrorCode.Forbidden,
        serverMessage ?? 'Bạn không có quyền truy cập danh sách câu hỏi.',
        { status, cause: error },
      );
    }

    if (status === 404) {
      return new QuestionError(
        QuestionErrorCode.NotFound,
        serverMessage ?? 'Không tìm thấy câu hỏi cho chuyên đề này.',
        { status, cause: error },
      );
    }

    if (status === 422) {
      return new QuestionError(
        QuestionErrorCode.InvalidRequest,
        serverMessage ?? 'Yêu cầu câu hỏi không hợp lệ.',
        { status, cause: error },
      );
    }

    if (status === 429) {
      return new QuestionError(
        QuestionErrorCode.RateLimited,
        serverMessage ?? 'Bạn đã thử quá nhiều lần, vui lòng chờ một chút.',
        { status, cause: error },
      );
    }

    if (status && status >= 500) {
      return new QuestionError(
        QuestionErrorCode.Server,
        serverMessage ?? 'Máy chủ đang gặp sự cố, vui lòng thử lại sau.',
        { status, cause: error },
      );
    }

    return new QuestionError(
      QuestionErrorCode.Unknown,
      serverMessage ?? (error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.'),
      { status, cause: error },
    );
  }

  return new QuestionError(
    QuestionErrorCode.Unknown,
    error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.',
    { cause: error },
  );
}
