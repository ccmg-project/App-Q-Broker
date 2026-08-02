import { authStore, SESSION_STORAGE_KEY } from '@/lib/auth/store';
import { getItem, removeItem, setItem } from '@/lib/storage';

jest.mock('@/lib/storage', () => ({
  getItem: jest.fn(),
  removeItem: jest.fn(),
  setItem: jest.fn(),
}));

describe('authStore', () => {
  beforeEach(() => {
    authStore.getState().clearSession();
    jest.clearAllMocks();
  });

  it('setSession persists and flips isAuthenticated', () => {
    authStore.getState().setSession({
      user: { id: 'u1', email: 'a@example.com' },
      accessToken: 'access',
      refreshToken: 'refresh',
      expiresIn: 3600,
    });

    expect(authStore.getState().isAuthenticated).toBe(true);
    expect(authStore.getState().accessToken).toBe('access');
    expect(setItem).toHaveBeenCalledWith(
      SESSION_STORAGE_KEY,
      expect.objectContaining({ accessToken: 'access' }),
    );
  });

  it('updateTokens rotates access/refresh without touching user', () => {
    authStore.getState().setSession({
      user: { id: 'u1', email: 'a@example.com', name: 'Keep' },
      accessToken: 'old-access',
      refreshToken: 'old-refresh',
      expiresIn: 100,
    });

    authStore.getState().updateTokens({
      accessToken: 'new-access',
      refreshToken: 'new-refresh',
      expiresIn: 3600,
    });

    expect(authStore.getState().user?.name).toBe('Keep');
    expect(authStore.getState().accessToken).toBe('new-access');
    expect(authStore.getState().isAuthenticated).toBe(true);
  });

  it('hydrate loads persisted session', async () => {
    (getItem as jest.Mock).mockReturnValueOnce({
      user: { id: 'u1', email: 'a@example.com' },
      accessToken: 'access',
      refreshToken: 'refresh',
      expiresIn: 3600,
    });

    await authStore.getState().hydrate();

    expect(authStore.getState().isHydrated).toBe(true);
    expect(authStore.getState().isAuthenticated).toBe(true);
  });

  it('hydrate falls back to empty session when storage is empty', async () => {
    (getItem as jest.Mock).mockReturnValueOnce(null);

    await authStore.getState().hydrate();

    expect(authStore.getState().isHydrated).toBe(true);
    expect(authStore.getState().isAuthenticated).toBe(false);
    expect(authStore.getState().accessToken).toBeNull();
  });

  it('clearSession removes persisted data', () => {
    authStore.getState().setSession({
      user: { id: 'u1', email: 'a@example.com' },
      accessToken: 'access',
      refreshToken: 'refresh',
      expiresIn: 3600,
    });

    authStore.getState().clearSession();

    expect(authStore.getState().isAuthenticated).toBe(false);
    expect(authStore.getState().accessToken).toBeNull();
    expect(removeItem).toHaveBeenCalledWith(SESSION_STORAGE_KEY);
  });
});
