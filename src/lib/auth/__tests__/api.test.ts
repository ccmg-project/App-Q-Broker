import { authApi } from '@/lib/auth';
import { authStore } from '@/lib/auth/store';

jest.mock('@/lib/auth/client', () => {
  const mockPost = jest.fn();
  const mockGet = jest.fn();
  const mockPatch = jest.fn();
  return {
    getAuthHttpClient: () => ({
      post: mockPost,
      get: mockGet,
      patch: mockPatch,
    }),
    __mockPost: mockPost,
    __mockGet: mockGet,
    __mockPatch: mockPatch,
  };
});

const { getAuthHttpClient } = jest.requireMock('@/lib/auth/client') as {
  getAuthHttpClient: () => { post: jest.Mock; get: jest.Mock; patch: jest.Mock };
};

// BE trả về `data: { user, tokens: { accessToken, refreshToken, expiresIn } }`.
const authResponseDto = {
  user: { id: 'u1', email: 'a@example.com', name: 'An' },
  tokens: { accessToken: 'access-1', refreshToken: 'refresh-1', expiresIn: 3600 },
};

const refreshResponseDto = { accessToken: 'access-1', refreshToken: 'refresh-1', expiresIn: 3600 };

describe('authApi', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    authStore.getState().clearSession();
  });

  it('login unwraps envelope and returns nested { user, tokens }', async () => {
    getAuthHttpClient().post.mockResolvedValueOnce({ data: { data: authResponseDto } });

    const result = await authApi.login({ email: 'a@example.com', password: 'secret' });

    expect(getAuthHttpClient().post).toHaveBeenCalledWith(
      '/v1/auth/login',
      { email: 'a@example.com', password: 'secret' },
      undefined,
    );
    expect(result).toEqual(authResponseDto);
  });

  it('register posts RegisterDto as-is', async () => {
    getAuthHttpClient().post.mockResolvedValueOnce({ data: { data: authResponseDto } });

    await authApi.register({ name: 'An', email: 'a@example.com', password: 'secret' });

    expect(getAuthHttpClient().post).toHaveBeenCalledWith(
      '/v1/auth/register',
      { name: 'An', email: 'a@example.com', password: 'secret' },
      undefined,
    );
  });

  it('logout sends refresh token', async () => {
    getAuthHttpClient().post.mockResolvedValueOnce({ data: undefined });

    await authApi.logout({ refreshToken: 'refresh-1' });

    expect(getAuthHttpClient().post).toHaveBeenCalledWith(
      '/v1/auth/logout',
      { refreshToken: 'refresh-1' },
      undefined,
    );
  });

  it('me returns unwrapped user', async () => {
    const user = { id: 'u1', email: 'a@example.com' };
    getAuthHttpClient().get.mockResolvedValueOnce({ data: { data: user } });

    await expect(authApi.me()).resolves.toEqual(user);
  });

  it('me forwards AbortSignal', async () => {
    const controller = new AbortController();
    const user = { id: 'u1', email: 'a@example.com' };
    getAuthHttpClient().get.mockResolvedValueOnce({ data: { data: user } });

    await authApi.me({ signal: controller.signal });

    expect(getAuthHttpClient().get).toHaveBeenCalledWith('/v1/auth/me', { signal: controller.signal });
  });

  it('updateProfile PATCH /v1/users/me', async () => {
    const user = { id: 'u1', email: 'a@example.com', name: 'Updated' };
    getAuthHttpClient().patch.mockResolvedValueOnce({ data: { data: user } });

    const result = await authApi.updateProfile({ name: 'Updated' });

    expect(getAuthHttpClient().patch).toHaveBeenCalledWith(
      '/v1/users/me',
      { name: 'Updated' },
      undefined,
    );
    expect(result).toEqual(user);
  });

  it('refreshToken returns flat tokens payload', async () => {
    getAuthHttpClient().post.mockResolvedValueOnce({ data: { data: refreshResponseDto } });

    const result = await authApi.refreshToken({ refreshToken: 'refresh-1' });

    expect(getAuthHttpClient().post).toHaveBeenCalledWith(
      '/v1/auth/refresh-token',
      { refreshToken: 'refresh-1' },
      undefined,
    );
    expect(result).toEqual(refreshResponseDto);
  });
});
