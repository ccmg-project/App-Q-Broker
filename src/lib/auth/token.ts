import { getItem, removeItem, setItem } from '@/lib/storage';

/**
 * Cặp token trả về từ `POST /v1/auth/login` của BE.
 * Lưu trong MMKV vì đây là dữ liệu nhạy cảm (xem CLAUDE.md).
 */
export type AuthTokens = {
  accessToken: string;
  refreshToken?: string;
};

const TOKEN_KEY = 'auth.tokens';

// Cache trong RAM để interceptor không phải JSON.parse ở mỗi request.
let cachedTokens: AuthTokens | null | undefined;

export function getAuthTokens(): AuthTokens | null {
  if (cachedTokens === undefined) {
    cachedTokens = getItem<AuthTokens>(TOKEN_KEY);
  }
  return cachedTokens;
}

export function setAuthTokens(tokens: AuthTokens): void {
  cachedTokens = tokens;
  setItem(TOKEN_KEY, tokens);
}

export function clearAuthTokens(): void {
  cachedTokens = null;
  removeItem(TOKEN_KEY);
}
