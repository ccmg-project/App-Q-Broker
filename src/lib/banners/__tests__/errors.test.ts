import type { AxiosError } from 'axios';
import { AxiosHeaders } from 'axios';

import { BannerError, BannerErrorCode, toBannerError } from '@/lib/banners/errors';

function buildAxiosError(options: {
  status?: number;
  data?: unknown;
  code?: string;
  hasResponse?: boolean;
}): AxiosError {
  const axiosError: Partial<AxiosError> & { isAxiosError: true; code?: string } = {
    isAxiosError: true,
    name: 'AxiosError',
    message: 'request failed',
  };
  if (options.code) {
    axiosError.code = options.code;
  }
  if (options.hasResponse && options.status) {
    axiosError.response = {
      status: options.status,
      data: options.data,
      statusText: String(options.status),
      headers: {},
      config: { headers: new AxiosHeaders() } as never,
    } as never;
  }
  return axiosError as AxiosError;
}

describe('toBannerError', () => {
  it('returns the same instance when already a BannerError', () => {
    const original = new BannerError(BannerErrorCode.NotFound, 'oops');
    expect(toBannerError(original)).toBe(original);
  });

  it('maps ECONNABORTED to Timeout', () => {
    const err = buildAxiosError({ code: 'ECONNABORTED', hasResponse: false });
    const mapped = toBannerError(err);
    expect(mapped).toBeInstanceOf(BannerError);
    expect(mapped.code).toBe(BannerErrorCode.Timeout);
  });

  it('maps missing response to Network', () => {
    const err = buildAxiosError({ hasResponse: false });
    const mapped = toBannerError(err);
    expect(mapped.code).toBe(BannerErrorCode.Network);
  });

  it('maps 400 to InvalidRequest', () => {
    const err = buildAxiosError({ status: 400, data: { message: 'bad' }, hasResponse: true });
    const mapped = toBannerError(err);
    expect(mapped.code).toBe(BannerErrorCode.InvalidRequest);
    expect(mapped.message).toBe('bad');
  });

  it('maps 401 to Unauthorized', () => {
    const err = buildAxiosError({ status: 401, hasResponse: true });
    const mapped = toBannerError(err);
    expect(mapped.code).toBe(BannerErrorCode.Unauthorized);
  });

  it('maps 403 to Forbidden', () => {
    const err = buildAxiosError({ status: 403, hasResponse: true });
    const mapped = toBannerError(err);
    expect(mapped.code).toBe(BannerErrorCode.Forbidden);
  });

  it('maps 404 to NotFound', () => {
    const err = buildAxiosError({ status: 404, hasResponse: true });
    const mapped = toBannerError(err);
    expect(mapped.code).toBe(BannerErrorCode.NotFound);
  });

  it('maps 409 to DuplicateTitle', () => {
    const err = buildAxiosError({
      status: 409,
      data: { message: 'Tiêu đề banner đã tồn tại.' },
      hasResponse: true,
    });
    const mapped = toBannerError(err);
    expect(mapped.code).toBe(BannerErrorCode.DuplicateTitle);
    expect(mapped.message).toBe('Tiêu đề banner đã tồn tại.');
  });

  it('maps 413 to FileTooLarge', () => {
    const err = buildAxiosError({ status: 413, hasResponse: true });
    const mapped = toBannerError(err);
    expect(mapped.code).toBe(BannerErrorCode.FileTooLarge);
  });

  it('maps 415 to InvalidFile', () => {
    const err = buildAxiosError({ status: 415, hasResponse: true });
    const mapped = toBannerError(err);
    expect(mapped.code).toBe(BannerErrorCode.InvalidFile);
  });

  it('maps 422 to InvalidRequest', () => {
    const err = buildAxiosError({ status: 422, hasResponse: true });
    const mapped = toBannerError(err);
    expect(mapped.code).toBe(BannerErrorCode.InvalidRequest);
  });

  it('maps 429 to RateLimited', () => {
    const err = buildAxiosError({ status: 429, hasResponse: true });
    const mapped = toBannerError(err);
    expect(mapped.code).toBe(BannerErrorCode.RateLimited);
  });

  it('maps 5xx to Server', () => {
    const err = buildAxiosError({ status: 500, hasResponse: true });
    const mapped = toBannerError(err);
    expect(mapped.code).toBe(BannerErrorCode.Server);
  });

  it('joins array messages from class-validator', () => {
    const err = buildAxiosError({
      status: 400,
      data: { message: ['field A invalid', 'field B invalid'] },
      hasResponse: true,
    });
    const mapped = toBannerError(err);
    expect(mapped.message).toBe('field A invalid; field B invalid');
  });

  it('falls back to Unknown for non-axios errors', () => {
    const mapped = toBannerError(new Error('boom'));
    expect(mapped.code).toBe(BannerErrorCode.Unknown);
    expect(mapped.message).toBe('boom');
  });

  it('handles unknown thrown value gracefully', () => {
    const mapped = toBannerError('oops');
    expect(mapped.code).toBe(BannerErrorCode.Unknown);
  });
});
