// Pure HTTP transport cho auth endpoints.
// Không transform DTO, không gọi store - queries.ts làm việc đó.
import type { ApiConfig } from './client';
import type {
  ApiEnvelope,
  AuthResponseDto,
  LoginDto,
  LogoutDto,
  RefreshTokenDto,
  RegisterDto,
  UpdateProfileDto,
  User,
} from './types';

import { getAuthHttpClient } from './client';

export type AuthApi = {
  login: (input: LoginDto, config?: ApiConfig) => Promise<AuthResponseDto>;
  register: (input: RegisterDto, config?: ApiConfig) => Promise<AuthResponseDto>;
  logout: (input: LogoutDto, config?: ApiConfig) => Promise<void>;
  me: (config?: ApiConfig) => Promise<User>;
  updateProfile: (input: UpdateProfileDto, config?: ApiConfig) => Promise<User>;
  refreshToken: (input: RefreshTokenDto, config?: ApiConfig) => Promise<AuthResponseDto>;
};

export const authApi: AuthApi = {
  login(input, config) {
    return getAuthHttpClient()
      .post<ApiEnvelope<AuthResponseDto>>('/v1/auth/login', input, config)
      .then(res => res.data.data);
  },
  register(input, config) {
    return getAuthHttpClient()
      .post<ApiEnvelope<AuthResponseDto>>('/v1/auth/register', input, config)
      .then(res => res.data.data);
  },
  logout({ refreshToken }, config) {
    return getAuthHttpClient()
      .post<void>('/v1/auth/logout', { refreshToken }, config)
      .then(() => undefined);
  },
  me(config) {
    return getAuthHttpClient()
      .get<ApiEnvelope<User>>('/v1/auth/me', config)
      .then(res => res.data.data);
  },
  updateProfile(input, config) {
    return getAuthHttpClient()
      .patch<ApiEnvelope<User>>('/v1/users/me', input, config)
      .then(res => res.data.data);
  },
  refreshToken(input, config) {
    return getAuthHttpClient()
      .post<ApiEnvelope<AuthResponseDto>>('/v1/auth/refresh-token', input, config)
      .then(res => res.data.data);
  },
};
