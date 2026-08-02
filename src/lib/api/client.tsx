import type { AxiosInstance } from 'axios';
import axios from 'axios';
import Env from 'env';

import { authLog } from '@/lib/auth/logger';
import { getAccessToken } from '@/lib/auth/store';

const DEFAULT_TIMEOUT_MS = 15_000;
const SCOPE = 'api.client';

export function createApiClient(options: { baseURL: string; timeoutMs?: number }): AxiosInstance {
  const instance = axios.create({
    baseURL: options.baseURL,
    timeout: options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
  });

  instance.interceptors.request.use((config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.set('Authorization', `Bearer ${token}`);
    }
    authLog.debug(SCOPE, 'request', {
      method: (config.method ?? 'get').toString().toUpperCase(),
      url: config.url,
      hasToken: Boolean(token),
    });
    return config;
  });

  return instance;
}

// Generic client for non-auth endpoints. Auth modules should NOT use this -
// they go through lib/auth/client.ts which adds refresh-token handling.
export const client = createApiClient({ baseURL: Env.EXPO_PUBLIC_API_URL });
