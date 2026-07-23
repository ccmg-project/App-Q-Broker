import { client } from '@/lib/api/client';
import { login, logout, me, register } from '@/lib/auth/api';

jest.mock('@/lib/api/client', () => ({
  client: { post: jest.fn(), get: jest.fn() },
}));

describe('auth API mapping', () => {
  beforeEach(() => jest.clearAllMocks());

  it('maps login response tokens and user into a session', async () => {
    (client.post as jest.Mock).mockResolvedValue({
      data: { data: { user: { id: 'u1', email: 'a@example.com' }, tokens: { accessToken: 'a', refreshToken: 'r', expiresIn: 3600 } } },
    });

    await expect(login({ email: 'a@example.com', password: 'secret' })).resolves.toEqual({
      user: { id: 'u1', email: 'a@example.com' },
      accessToken: 'a',
      refreshToken: 'r',
      expiresIn: 3600,
    });
  });

  it('maps username to name for register', async () => {
    (client.post as jest.Mock).mockResolvedValue({ data: { data: { user: { id: 'u1' }, tokens: { accessToken: 'a', refreshToken: 'r', expiresIn: 1 } } } });
    await register({ username: 'A', email: 'a@example.com', password: 'secret' });
    expect(client.post).toHaveBeenCalledWith('/v1/auth/register', { name: 'A', email: 'a@example.com', password: 'secret' });
  });

  it('sends refresh token on logout and returns current user from me', async () => {
    (client.post as jest.Mock).mockResolvedValue({ data: { data: null } });
    (client.get as jest.Mock).mockResolvedValue({ data: { data: { id: 'u1' } } });
    await expect(logout('refresh')).resolves.toBeUndefined();
    await expect(me()).resolves.toEqual({ id: 'u1' });
    expect(client.post).toHaveBeenCalledWith('/v1/auth/logout', { refreshToken: 'refresh' });
  });
});
