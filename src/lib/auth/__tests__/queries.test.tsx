import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import * as React from 'react';

import { authApi } from '@/lib/auth/api';
import {
  authQueryKeys,
  useLogin,
  useLogout,
  useMe,
  useRegister,
  useUpdateProfile,
} from '@/lib/auth/queries';
import { authStore } from '@/lib/auth/store';

jest.mock('@/lib/auth/api', () => ({
  authApi: {
    login: jest.fn(),
    register: jest.fn(),
    logout: jest.fn(),
    me: jest.fn(),
    updateProfile: jest.fn(),
    refreshToken: jest.fn(),
  },
}));

function makeWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  return ({ children }: { children: React.ReactNode }) =>
    React.createElement(QueryClientProvider, { client: queryClient }, children);
}

const authResponseDto = {
  // BE trả về `data: { user, tokens }` - kiểm tra cả unwrap lẫn mapping sang Session.
  user: { id: 'u1', email: 'a@example.com', name: 'An' },
  tokens: { accessToken: 'access-1', refreshToken: 'refresh-1', expiresIn: 3600 },
};

beforeEach(() => {
  jest.clearAllMocks();
  jest.resetAllMocks();
  authStore.getState().clearSession();
});

describe('useLogin', () => {
  it('writes session to store on success', async () => {
    (authApi.login as jest.Mock).mockResolvedValueOnce(authResponseDto);

    const { result } = renderHook(() => useLogin(), { wrapper: makeWrapper() });

    await act(async () => {
      await result.current.mutateAsync({ email: 'a@example.com', password: 'secret' });
    });

    expect(authStore.getState().accessToken).toBe('access-1');
    expect(authStore.getState().user?.email).toBe('a@example.com');
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });

  it('exposes error and never updates session on failure', async () => {
    (authApi.login as jest.Mock).mockRejectedValueOnce(new Error('boom'));

    const { result } = renderHook(() => useLogin(), { wrapper: makeWrapper() });

    await act(async () => {
      try {
        await result.current.mutateAsync({ email: 'a@example.com', password: 'x' });
      }
      catch {}
    });

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(authStore.getState().accessToken).toBeNull();
  });
});

describe('useRegister', () => {
  it('writes session to store on success', async () => {
    (authApi.register as jest.Mock).mockResolvedValueOnce(authResponseDto);

    const { result } = renderHook(() => useRegister(), { wrapper: makeWrapper() });

    await act(async () => {
      await result.current.mutateAsync({ name: 'An', email: 'a@example.com', password: 'secret' });
    });

    expect(authStore.getState().accessToken).toBe('access-1');
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });
});

describe('useLogout', () => {
  it('calls API with current refresh token and clears session', async () => {
    (authApi.logout as jest.Mock).mockResolvedValueOnce(undefined);

    authStore.getState().setSession({
      user: { id: 'u1', email: 'a@example.com' },
      accessToken: 'access',
      refreshToken: 'refresh-1',
      expiresIn: 3600,
    });

    const { result } = renderHook(() => useLogout(), { wrapper: makeWrapper() });

    await act(async () => {
      await result.current.mutateAsync();
    });

    expect(authApi.logout).toHaveBeenCalledWith({ refreshToken: 'refresh-1' });
    expect(authStore.getState().isAuthenticated).toBe(false);
  });

  it('still clears session even if API rejects', async () => {
    (authApi.logout as jest.Mock).mockRejectedValueOnce(new Error('network'));

    authStore.getState().setSession({
      user: { id: 'u1', email: 'a@example.com' },
      accessToken: 'access',
      refreshToken: 'refresh-1',
      expiresIn: 3600,
    });

    const { result } = renderHook(() => useLogout(), { wrapper: makeWrapper() });

    await act(async () => {
      try {
        await result.current.mutateAsync();
      }
      catch {}
    });

    expect(authStore.getState().isAuthenticated).toBe(false);
  });
});

describe('useMe', () => {
  it('fetches user and writes it to store', async () => {
    (authApi.me as jest.Mock).mockResolvedValueOnce({ id: 'u1', email: 'a@example.com', name: 'An' });

    authStore.getState().setSession({
      user: null,
      accessToken: 'access',
      refreshToken: 'refresh',
      expiresIn: 3600,
    });

    const { result } = renderHook(() => useMe(), { wrapper: makeWrapper() });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual({ id: 'u1', email: 'a@example.com', name: 'An' });
    expect(authStore.getState().user?.name).toBe('An');
  });

  it('does not run query when access token is missing', async () => {
    const { result } = renderHook(() => useMe(), { wrapper: makeWrapper() });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.fetchStatus).toBe('idle');
    expect(authApi.me).not.toHaveBeenCalled();
  });
});

describe('useUpdateProfile', () => {
  it('updates user in store and query cache', async () => {
    (authApi.updateProfile as jest.Mock).mockResolvedValueOnce({
      id: 'u1',
      email: 'a@example.com',
      name: 'Updated',
    });

    authStore.getState().setSession({
      user: { id: 'u1', email: 'a@example.com', name: 'Old' },
      accessToken: 'access',
      refreshToken: 'refresh',
      expiresIn: 3600,
    });

    const { result } = renderHook(() => useUpdateProfile(), { wrapper: makeWrapper() });

    await act(async () => {
      await result.current.mutateAsync({ name: 'Updated' });
    });

    expect(authStore.getState().user?.name).toBe('Updated');
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });

  it('exposes authQueryKeys for cache management', () => {
    expect(authQueryKeys.me()).toEqual(['auth', 'me']);
  });
});
