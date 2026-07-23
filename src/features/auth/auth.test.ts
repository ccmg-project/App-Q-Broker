import { authStore } from '@/lib/auth/store';
import { getItem, removeItem, setItem } from '@/lib/storage';

jest.mock('@/lib/storage', () => ({
  getItem: jest.fn(),
  removeItem: jest.fn(),
  setItem: jest.fn(),
}));

describe('auth store', () => {
  beforeEach(() => {
    authStore.getState().clearSession();
    jest.clearAllMocks();
  });

  it('persists and exposes an authenticated session', () => {
    const session = {
      user: { id: 'u1', email: 'a@example.com', name: 'A' },
      accessToken: 'access',
      refreshToken: 'refresh',
      expiresIn: 3600,
    };

    authStore.getState().setSession(session);

    expect(authStore.getState().isAuthenticated).toBe(true);
    expect(authStore.getState().accessToken).toBe('access');
    expect(setItem).toHaveBeenCalled();
  });

  it('hydrates a persisted session', async () => {
    (getItem as jest.Mock).mockReturnValue({
      user: { id: 'u1', email: 'a@example.com', name: 'A' },
      accessToken: 'access',
      refreshToken: 'refresh',
      expiresIn: 3600,
    });

    await authStore.getState().hydrate();

    expect(authStore.getState().isHydrated).toBe(true);
    expect(authStore.getState().isAuthenticated).toBe(true);
  });

  it('clears persisted session', () => {
    authStore.getState().clearSession();

    expect(authStore.getState().isAuthenticated).toBe(false);
    expect(removeItem).toHaveBeenCalled();
  });
});
