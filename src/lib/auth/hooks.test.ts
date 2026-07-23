import { renderHook, waitFor } from '@testing-library/react-native';

import { me } from '@/lib/auth/api';
import { useAuth, useMe } from '@/lib/auth/hooks';
import { authStore } from '@/lib/auth/store';

jest.mock('@/lib/auth/api', () => ({
  me: jest.fn(),
  login: jest.fn(),
  logout: jest.fn(),
  register: jest.fn(),
}));

describe('useMe', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    authStore.getState().setUser(null);
  });

  it('fetches and stores the current user', async () => {
    const user = { id: 'u1', email: 'a@example.com', name: 'An' };
    (me as jest.Mock).mockResolvedValue(user);

    const { result } = renderHook(() => useMe());
    await expect(result.current()).resolves.toEqual(user);

    await waitFor(() => expect(authStore.getState().user).toEqual(user));
    expect(me).toHaveBeenCalledTimes(1);
  });
});

describe('useAuth', () => {
  it('exposes the current session and auth actions', () => {
    const { result } = renderHook(() => useAuth());

    expect(result.current.user).toEqual(authStore.getState().user);
    expect(result.current.isAuthenticated).toBe(authStore.getState().isAuthenticated);
    expect(result.current.isHydrated).toBe(authStore.getState().isHydrated);
    expect(result.current.accessToken).toBe(authStore.getState().accessToken);
    expect(result.current.login).toEqual(expect.any(Function));
    expect(result.current.register).toEqual(expect.any(Function));
    expect(result.current.logout).toEqual(expect.any(Function));
    expect(result.current.refreshUser).toEqual(expect.any(Function));
  });
});
