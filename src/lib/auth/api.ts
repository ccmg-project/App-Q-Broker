// Pure HTTP transport cho auth endpoints.
// Không transform DTO, không gọi store - queries.ts làm việc đó.
import type { ApiConfig } from './client';
import type {
  ApiEnvelope,
  AuthResponseDto,
  LoginDto,
  LogoutDto,
  RefreshResponseDto,
  RefreshTokenDto,
  RegisterDto,
  UpdateProfileDto,
  User,
} from './types';

import { getAuthHttpClient } from './client';
import { authLog } from './logger';

export type AuthApi = {
  login: (input: LoginDto, config?: ApiConfig) => Promise<AuthResponseDto>;
  register: (input: RegisterDto, config?: ApiConfig) => Promise<AuthResponseDto>;
  logout: (input: LogoutDto, config?: ApiConfig) => Promise<void>;
  me: (config?: ApiConfig) => Promise<User>;
  updateProfile: (input: UpdateProfileDto, config?: ApiConfig) => Promise<User>;
  refreshToken: (input: RefreshTokenDto, config?: ApiConfig) => Promise<RefreshResponseDto>;
};

const SCOPE = 'api';

function logCallStart(method: string, url: string, fields: Record<string, unknown> = {}) {
  authLog.debug(SCOPE, `${method} ${url} → request`, { ...fields });
}

function logCallOk(method: string, url: string, fields: Record<string, unknown> = {}) {
  authLog.debug(SCOPE, `${method} ${url} ← ok`, { ...fields });
}

function logCallErr(method: string, url: string, err: unknown) {
  const status = (err as { response?: { status?: number } })?.response?.status;
  const code = (err as { code?: string })?.code;
  authLog.warn(SCOPE, `${method} ${url} ← fail`, {
    status,
    code,
    name: err instanceof Error ? err.name : undefined,
  });
}

export const authApi: AuthApi = {
  login(input, config) {
    logCallStart('POST', '/v1/auth/login', { email: input.email });
    return getAuthHttpClient()
      .post<ApiEnvelope<AuthResponseDto>>('/v1/auth/login', input, config)
      .then((res) => {
        logCallOk('POST', '/v1/auth/login', { hasUser: Boolean(res.data.data?.user) });
        return res.data.data;
      })
      .catch((err) => {
        logCallErr('POST', '/v1/auth/login', err);
        throw err;
      });
  },
  register(input, config) {
    logCallStart('POST', '/v1/auth/register', { email: input.email });
    return getAuthHttpClient()
      .post<ApiEnvelope<AuthResponseDto>>('/v1/auth/register', input, config)
      .then((res) => {
        logCallOk('POST', '/v1/auth/register', { hasUser: Boolean(res.data.data?.user) });
        return res.data.data;
      })
      .catch((err) => {
        logCallErr('POST', '/v1/auth/register', err);
        throw err;
      });
  },
  logout({ refreshToken }, config) {
    authLog.debug(SCOPE, 'POST /v1/auth/logout → request', {
      refreshToken: authLog.maskToken(refreshToken),
    });
    return getAuthHttpClient()
      .post<void>('/v1/auth/logout', { refreshToken }, config)
      .then(() => undefined)
      .catch((err) => {
        logCallErr('POST', '/v1/auth/logout', err);
        throw err;
      });
  },
  me(config) {
    logCallStart('GET', '/v1/auth/me');
    return getAuthHttpClient()
      .get<ApiEnvelope<User>>('/v1/auth/me', config)
      .then((res) => {
        logCallOk('GET', '/v1/auth/me', { hasUser: Boolean(res.data.data?.id) });
        return res.data.data;
      })
      .catch((err) => {
        logCallErr('GET', '/v1/auth/me', err);
        throw err;
      });
  },
  updateProfile(input, config) {
    logCallStart('PATCH', '/v1/users/me', { fields: Object.keys(input) });
    return getAuthHttpClient()
      .patch<ApiEnvelope<User>>('/v1/users/me', input, config)
      .then((res) => {
        logCallOk('PATCH', '/v1/users/me', { hasUser: Boolean(res.data.data?.id) });
        return res.data.data;
      })
      .catch((err) => {
        logCallErr('PATCH', '/v1/users/me', err);
        throw err;
      });
  },
  refreshToken(input, config) {
    authLog.debug(SCOPE, 'POST /v1/auth/refresh-token → request', {
      refreshToken: authLog.maskToken(input.refreshToken),
    });
    return getAuthHttpClient()
      .post<ApiEnvelope<RefreshResponseDto>>('/v1/auth/refresh-token', input, config)
      .then((res) => {
        logCallOk('POST', '/v1/auth/refresh-token', {});
        return res.data.data;
      })
      .catch((err) => {
        logCallErr('POST', '/v1/auth/refresh-token', err);
        throw err;
      });
  },
};
