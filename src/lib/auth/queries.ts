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
import { authStore } from './store';

export const authQueryKeys = {
  all: ['auth'] as const,
  me: () => [...authQueryKeys.all, 'me'] as const,
};

function toSession(dto: AuthResponseDto): Session {
  return {
    accessToken: dto.accessToken,
    refreshToken: dto.refreshToken,
    expiresIn: dto.expiresIn,
    user: dto.user,
  };
}

export function useLogin() {
  return useMutation<Session, Error, LoginDto>({
    mutationFn: async input => toSession(await authApi.login(input)),
    onSuccess: session => authStore.getState().setSession(session),
  });
}

export function useRegister() {
  return useMutation<Session, Error, RegisterDto>({
    mutationFn: async input => toSession(await authApi.register(input)),
    onSuccess: session => authStore.getState().setSession(session),
  });
}

export function useLogout() {
  return useMutation<void, Error, void>({
    mutationFn: async () => {
      const refreshToken = authStore.getState().refreshToken;
      if (!refreshToken)
        return;
      try {
        await authApi.logout({ refreshToken });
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
  });

  React.useEffect(() => {
    if (query.data) {
      authStore.getState().setUser(query.data);
    }
  }, [query.data]);

  return {
    ...query,
    refresh: () => queryClient.invalidateQueries({ queryKey: authQueryKeys.me() }),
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
