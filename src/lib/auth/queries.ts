import type {
  AuthResponseDto,
  LoginDto,
  RegisterDto,
  Session,
  UpdateProfileDto,
  User,
} from './types';
// React Query layer - nơi các DTO được chuyển sang domain model và đồng bộ với store.
// UI chỉ gọi hook ở đây, không gọi thẳng API.
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import * as React from 'react';
import { authApi } from './api';
import { authLog } from './logger';
import { authStore } from './store';

export const authQueryKeys = {
  all: ['auth'] as const,
  me: () => [...authQueryKeys.all, 'me'] as const,
};

function toSession(dto: AuthResponseDto): Session {
  return {
    accessToken: dto.tokens?.accessToken ?? null,
    refreshToken: dto.tokens?.refreshToken ?? null,
    expiresIn: dto.tokens?.expiresIn ?? 0,
    user: dto.user ?? null,
  };
}

export function useLogin() {
  return useMutation<Session, Error, LoginDto>({
    mutationFn: async input => toSession(await authApi.login(input)),
    onSuccess: (session) => {
      authLog.debug('query', 'login success', {
        hasUser: Boolean(session.user),
        accessToken: authLog.maskToken(session.accessToken),
      });
      authStore.getState().setSession(session);
    },
    onError: (error) => {
      authLog.warn('query', 'login error', {
        message: error.message,
        name: error.name,
      });
    },
  });
}

export function useRegister() {
  return useMutation<Session, Error, RegisterDto>({
    mutationFn: async input => toSession(await authApi.register(input)),
    onSuccess: (session) => {
      authLog.debug('query', 'register success', {
        hasUser: Boolean(session.user),
        accessToken: authLog.maskToken(session.accessToken),
      });
      authStore.getState().setSession(session);
    },
    onError: (error) => {
      authLog.warn('query', 'register error', {
        message: error.message,
        name: error.name,
      });
    },
  });
}

export function useLogout() {
  return useMutation<void, Error, void>({
    mutationFn: async () => {
      const refreshToken = authStore.getState().refreshToken;
      if (!refreshToken) {
        authLog.debug('query', 'logout skipped: no refresh token');
        return;
      }
      try {
        await authApi.logout({ refreshToken });
        authLog.debug('query', 'logout ok');
      }
      finally {
        // Luôn clear local session dù server có lỗi - tránh giữ phiên đã đăng xuất.
        authStore.getState().clearSession();
      }
    },
  });
}

export function useMe(options: { enabled?: boolean } = {}) {
  const { enabled = true } = options;
  const queryClient = useQueryClient();
  const hasToken = Boolean(authStore.use.accessToken());

  const query = useQuery<User, Error>({
    queryKey: authQueryKeys.me(),
    queryFn: ({ signal }) => authApi.me({ signal }),
    enabled: enabled && hasToken,
    staleTime: 60_000,
    // Chỉ refetch khi thật sự cần - tránh loop khi component remount.
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
  });

  React.useEffect(() => {
    if (query.data) {
      authStore.getState().setUser(query.data);
    }
  }, [query.data]);

  // `refresh` phải có reference ổn định để useEffect deps không bắn liên tục.
  const refresh = React.useCallback(
    () => queryClient.invalidateQueries({ queryKey: authQueryKeys.me() }),
    [queryClient],
  );

  return {
    ...query,
    refresh,
  };
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation<User, Error, UpdateProfileDto>({
    mutationFn: input => authApi.updateProfile(input),
    onSuccess: (user) => {
      authStore.getState().setUser(user);
      queryClient.setQueryData(authQueryKeys.me(), user);
    },
  });
}

// Aggregate hook cho screen - chỉ trả state, không gọi hook bên trong hook.
// eslint-disable-next-line react/no-unnecessary-use-prefix
export function useAuthSession() {
  // `authStore.use.x()` là zustand selector subscription, không phải React Hook.

  const user = authStore.use.user();
  const accessToken = authStore.use.accessToken();
  const isHydrated = authStore.use.isHydrated();
  const isAuthenticated = authStore.use.isAuthenticated();

  return { user, accessToken, isHydrated, isAuthenticated };
}
