import * as React from 'react';
import { login, logout, me, register, updateProfile } from './api';
import { authStore } from './store';

type LoginInput = Parameters<typeof login>[0];
type RegisterInput = Parameters<typeof register>[0];

export function useLogin() {
  const setSession = authStore.use.setSession();
  return React.useCallback(async (input: LoginInput) => {
    const session = await login(input);
    setSession(session);
    return session;
  }, [setSession]);
}

export function useRegister() {
  const setSession = authStore.use.setSession();
  return React.useCallback(async (input: RegisterInput) => {
    const session = await register(input);
    setSession(session);
    return session;
  }, [setSession]);
}

export function useLogout() {
  const refreshToken = authStore.use.refreshToken();
  const clearSession = authStore.use.clearSession();
  return React.useCallback(async () => {
    try {
      if (refreshToken) {
        await logout(refreshToken);
      }
    }
    finally {
      // Xóa session local dù request server thất bại để không giữ phiên đã đăng xuất.
      clearSession();
    }
  }, [clearSession, refreshToken]);
}

export function useMe() {
  const setUser = authStore.use.setUser();
  return React.useCallback(async () => {
    const user = await me();
    setUser(user);
    return user;
  }, [setUser]);
}

export function useUpdateProfile() {
  const setUser = authStore.use.setUser();
  return React.useCallback(async (input: Parameters<typeof updateProfile>[0]) => {
    const user = await updateProfile(input);
    setUser(user);
    return user;
  }, [setUser]);
}

export function useAuth() {
  const user = authStore.use.user();
  const accessToken = authStore.use.accessToken();
  const isHydrated = authStore.use.isHydrated();
  const isAuthenticated = authStore.use.isAuthenticated();
  const login = useLogin();
  const register = useRegister();
  const logout = useLogout();
  const refreshUser = useMe();

  // Gom trạng thái phiên và các thao tác auth phổ biến để screen không phải đọc store trực tiếp.
  return {
    user,
    accessToken,
    isHydrated,
    isAuthenticated,
    login,
    register,
    logout,
    refreshUser,
  };
}
