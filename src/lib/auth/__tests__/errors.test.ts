import type { AxiosError } from 'axios';
import { AuthError, AuthErrorCode, toAuthError } from '@/lib/auth/errors';

function makeAxiosError(opts: {
  status?: number;
  data?: { code?: string; message?: string };
  code?: string;
  hasResponse?: boolean;
}): AxiosError {
  const config = { url: '/v1/auth/login' } as never;
  const hasResponse = opts.hasResponse ?? true;
  if (!hasResponse) {
    return { code: opts.code, message: 'fail', isAxiosError: true, config, response: undefined } as never;
  }
  return {
    code: opts.code,
    isAxiosError: true,
    message: 'fail',
    config,
    response: { status: opts.status ?? 0, data: opts.data ?? {}, statusText: '', headers: {}, config },
  } as never;
}

describe('toAuthError', () => {
  it('returns the same AuthError instance', () => {
    const err = new AuthError(AuthErrorCode.Unknown, 'x');
    expect(toAuthError(err)).toBe(err);
  });

  it('maps ECONNABORTED to Timeout', () => {
    const result = toAuthError(makeAxiosError({ code: 'ECONNABORTED', hasResponse: false }));
    expect(result).toBeInstanceOf(AuthError);
    expect(result.code).toBe(AuthErrorCode.Timeout);
  });

  it('maps network no-response to Network', () => {
    const result = toAuthError(makeAxiosError({ hasResponse: false }));
    expect(result.code).toBe(AuthErrorCode.Network);
  });

  it('maps 401 to InvalidCredentials using server message when provided', () => {
    const result = toAuthError(makeAxiosError({ status: 401, data: { message: 'Wrong creds' } }));
    expect(result.code).toBe(AuthErrorCode.InvalidCredentials);
    expect(result.message).toBe('Wrong creds');
    expect(result.status).toBe(401);
  });

  it('maps 422 to InvalidRequest', () => {
    const result = toAuthError(makeAxiosError({ status: 422 }));
    expect(result.code).toBe(AuthErrorCode.InvalidRequest);
  });

  it('maps 429 to RateLimited', () => {
    const result = toAuthError(makeAxiosError({ status: 429 }));
    expect(result.code).toBe(AuthErrorCode.RateLimited);
  });

  it('maps 5xx to Server', () => {
    expect(toAuthError(makeAxiosError({ status: 500 })).code).toBe(AuthErrorCode.Server);
    expect(toAuthError(makeAxiosError({ status: 503 })).code).toBe(AuthErrorCode.Server);
  });

  it('maps unknown shape to Unknown', () => {
    expect(toAuthError(new Error('plain'))).toBeInstanceOf(AuthError);
    expect(toAuthError(null)).toBeInstanceOf(AuthError);
  });
});
