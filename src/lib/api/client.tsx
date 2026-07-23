import type { AxiosError, InternalAxiosRequestConfig } from 'axios';
import type { AuthResponse } from '@/lib/auth/types';
import axios from 'axios';
import Env from 'env';
import { authStore, getAccessToken } from '@/lib/auth/store';

export const client = axios.create({
  baseURL: Env.EXPO_PUBLIC_API_URL,
});

client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshPromise: Promise<string> | null = null;

client.interceptors.response.use(undefined, async (error: AxiosError) => {
  const original = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;
  if (error.response?.status !== 401 || !original || original._retry || original.url?.includes('/auth/refresh-token')) {
    return Promise.reject(error);
  }

  const refreshToken = authStore.getState().refreshToken;
  if (!refreshToken)
    return Promise.reject(error);

  original._retry = true;
  refreshPromise ??= client.post<AuthResponse>('/v1/auth/refresh-token', { refreshToken })
    .then(({ data }) => {
      authStore.getState().setSession({ ...data, user: authStore.getState().user });
      return data.accessToken;
    })
    .catch((refreshError) => {
      authStore.getState().clearSession();
      throw refreshError;
    })
    .finally(() => { refreshPromise = null; });

  const accessToken = await refreshPromise;
  original.headers.Authorization = `Bearer ${accessToken}`;
  return client(original);
});
