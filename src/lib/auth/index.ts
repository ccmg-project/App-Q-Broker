// Public API của feature auth. UI chỉ import từ đây để tránh phụ thuộc vào cấu trúc nội bộ.
export {
  authApi,
  type AuthApi,
} from './api';

export {
  AuthError,
  AuthErrorCode,
  type AuthErrorCodeValue,
  toAuthError,
} from './errors';

export { authLog } from './logger';

export {
  authQueryKeys,
  useAuthSession,
  useLogin,
  useLogout,
  useMe,
  useRegister,
  useUpdateProfile,
} from './queries';

export {
  authStore,
  getAccessToken,
  getRefreshToken,
  SESSION_STORAGE_KEY,
} from './store';

export type {
  ApiEnvelope,
  AuthResponseDto,
  AuthTokensDto,
  LoginDto,
  LogoutDto,
  RefreshResponseDto,
  RefreshTokenDto,
  RegisterDto,
  Session,
  TokenPair,
  UpdateProfileDto,
  User,
} from './types';
