// Error mapping cho banner module.
// Kế thừa triết lý của AuthError: chuẩn hoá axios error thành domain error
// có code ổn định để UI dễ phân nhánh.

import type { AxiosError } from 'axios';

export const BannerErrorCode = {
  InvalidRequest: 'invalid_request',
  InvalidFile: 'invalid_file',
  FileTooLarge: 'file_too_large',
  DuplicateTitle: 'duplicate_title',
  NotFound: 'not_found',
  Forbidden: 'forbidden',
  Unauthorized: 'unauthorized',
  RateLimited: 'rate_limited',
  Server: 'server_error',
  Network: 'network_error',
  Timeout: 'timeout_error',
  Unknown: 'unknown_error',
} as const;

export type BannerErrorCodeValue = (typeof BannerErrorCode)[keyof typeof BannerErrorCode];

type ApiErrorBody = {
  code?: string;
  message?: string | string[];
};

export class BannerError extends Error {
  readonly code: BannerErrorCodeValue;
  readonly status?: number;
  readonly cause?: unknown;

  constructor(
    code: BannerErrorCodeValue,
    message: string,
    options: { status?: number; cause?: unknown } = {},
  ) {
    super(message);
    this.name = 'BannerError';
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

export function toBannerError(error: unknown): BannerError {
  if (error instanceof BannerError) {
    return error;
  }

  if (error && typeof error === 'object' && 'isAxiosError' in error) {
    const axiosError = error as AxiosError<ApiErrorBody>;
    const status = axiosError.response?.status;
    const body = axiosError.response?.data;
    const serverMessage = pickMessage(body);

    if (axiosError.code === 'ECONNABORTED') {
      return new BannerError(
        BannerErrorCode.Timeout,
        serverMessage ?? 'Yêu cầu đã hết thạm giờ, vui lòng thử lại.',
        { cause: error },
      );
    }

    if (!axiosError.response) {
      return new BannerError(
        BannerErrorCode.Network,
        serverMessage ?? 'Mất kết nối mạng, vui lòng kiểm tra và thử lại.',
        { cause: error },
      );
    }

    if (status === 400) {
      return new BannerError(
        BannerErrorCode.InvalidRequest,
        serverMessage ?? 'Thông tin banner gửi đi không hợp lệ.',
        { status, cause: error },
      );
    }

    if (status === 401) {
      return new BannerError(
        BannerErrorCode.Unauthorized,
        serverMessage ?? 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.',
        { status, cause: error },
      );
    }

    if (status === 403) {
      return new BannerError(
        BannerErrorCode.Forbidden,
        serverMessage ?? 'Bạn không có quyền thực hiện thao tác này.',
        { status, cause: error },
      );
    }

    if (status === 404) {
      return new BannerError(
        BannerErrorCode.NotFound,
        serverMessage ?? 'Không tìm thấy banner.',
        { status, cause: error },
      );
    }

    if (status === 409) {
      return new BannerError(
        BannerErrorCode.DuplicateTitle,
        serverMessage ?? 'Tiêu đề banner đã tồn tại.',
        { status, cause: error },
      );
    }

    if (status === 413) {
      return new BannerError(
        BannerErrorCode.FileTooLarge,
        serverMessage ?? 'File ảnh banner vượt quá dung lượng cho phép.',
        { status, cause: error },
      );
    }

    if (status === 415) {
      return new BannerError(
        BannerErrorCode.InvalidFile,
        serverMessage ?? 'Định dạng ảnh banner không được hỗ trợ.',
        { status, cause: error },
      );
    }

    if (status === 422) {
      return new BannerError(
        BannerErrorCode.InvalidRequest,
        serverMessage ?? 'Thông tin banner gửi đi không hợp lệ.',
        { status, cause: error },
      );
    }

    if (status === 429) {
      return new BannerError(
        BannerErrorCode.RateLimited,
        serverMessage ?? 'Bạn đã thử quá nhiều lần, vui lòng chờ một chút.',
        { status, cause: error },
      );
    }

    if (status && status >= 500) {
      return new BannerError(
        BannerErrorCode.Server,
        serverMessage ?? 'Máy chủ đang gặp sự cố, vui lòng thử lại sau.',
        { status, cause: error },
      );
    }

    return new BannerError(
      BannerErrorCode.Unknown,
      serverMessage ?? (error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.'),
      { status, cause: error },
    );
  }

  return new BannerError(
    BannerErrorCode.Unknown,
    error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định.',
    { cause: error },
  );
}
