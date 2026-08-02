import type { AxiosError } from 'axios';
import { AxiosHeaders } from 'axios';

import { EssayError, EssayErrorCode, toEssayError } from '@/lib/essays/errors';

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

describe('toEssayError', () => {
  it('returns the same instance when already an EssayError', () => {
    const original = new EssayError(EssayErrorCode.NotFound, 'oops');
    expect(toEssayError(original)).toBe(original);
  });

  it('maps ECONNABORTED to Timeout', () => {
    const err = buildAxiosError({ code: 'ECONNABORTED', hasResponse: false });
    const mapped = toEssayError(err);
    expect(mapped).toBeInstanceOf(EssayError);
    expect(mapped.code).toBe(EssayErrorCode.Timeout);
  });

  it('maps missing response to Network', () => {
    const err = buildAxiosError({ hasResponse: false });
    const mapped = toEssayError(err);
    expect(mapped.code).toBe(EssayErrorCode.Network);
  });

  it('maps 400 to InvalidRequest', () => {
    const err = buildAxiosError({ status: 400, data: { message: 'bad' }, hasResponse: true });
    const mapped = toEssayError(err);
    expect(mapped.code).toBe(EssayErrorCode.InvalidRequest);
    expect(mapped.message).toBe('bad');
  });

  it('maps 401 to Unauthorized', () => {
    const err = buildAxiosError({ status: 401, hasResponse: true });
    const mapped = toEssayError(err);
    expect(mapped.code).toBe(EssayErrorCode.Unauthorized);
  });

  it('maps 403 to Forbidden', () => {
    const err = buildAxiosError({ status: 403, hasResponse: true });
    const mapped = toEssayError(err);
    expect(mapped.code).toBe(EssayErrorCode.Forbidden);
  });

  it('maps 404 to NotFound', () => {
    const err = buildAxiosError({ status: 404, hasResponse: true });
    const mapped = toEssayError(err);
    expect(mapped.code).toBe(EssayErrorCode.NotFound);
  });

  it('maps 409 to Conflict (duplicate content)', () => {
    const err = buildAxiosError({
      status: 409,
      data: { message: 'Câu hỏi tự luận này đã tồn tại.' },
      hasResponse: true,
    });
    const mapped = toEssayError(err);
    expect(mapped.code).toBe(EssayErrorCode.Conflict);
    expect(mapped.message).toBe('Câu hỏi tự luận này đã tồn tại.');
  });

  it('maps 422 to InvalidRequest', () => {
    const err = buildAxiosError({ status: 422, hasResponse: true });
    const mapped = toEssayError(err);
    expect(mapped.code).toBe(EssayErrorCode.InvalidRequest);
  });

  it('maps 429 to RateLimited', () => {
    const err = buildAxiosError({ status: 429, hasResponse: true });
    const mapped = toEssayError(err);
    expect(mapped.code).toBe(EssayErrorCode.RateLimited);
  });

  it('maps 5xx to Server', () => {
    const err = buildAxiosError({ status: 500, hasResponse: true });
    const mapped = toEssayError(err);
    expect(mapped.code).toBe(EssayErrorCode.Server);
  });

  it('joins array messages from class-validator', () => {
    const err = buildAxiosError({
      status: 400,
      data: { message: ['field A invalid', 'field B invalid'] },
      hasResponse: true,
    });
    const mapped = toEssayError(err);
    expect(mapped.message).toBe('field A invalid; field B invalid');
  });

  it('falls back to Unknown for non-axios errors', () => {
    const mapped = toEssayError(new Error('boom'));
    expect(mapped.code).toBe(EssayErrorCode.Unknown);
    expect(mapped.message).toBe('boom');
  });

  it('handles unknown thrown value gracefully', () => {
    const mapped = toEssayError('oops');
    expect(mapped.code).toBe(EssayErrorCode.Unknown);
  });
});
