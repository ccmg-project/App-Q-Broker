import { AxiosHeaders } from 'axios';

import { client } from '@/lib/api/client';
import { authStore } from '@/lib/auth/store';

describe('generic api client', () => {
  it('attaches the current access token to requests', async () => {
    authStore.getState().clearSession();
    authStore.getState().setSession({
      user: null,
      accessToken: 'access',
      refreshToken: 'refresh',
      expiresIn: 3600,
    });

    const requestHandler = client.interceptors.request.handlers?.[0]?.fulfilled;
    expect(requestHandler).toBeDefined();

    const request = await requestHandler!({ headers: new AxiosHeaders() } as never);

    const authHeader = request.headers instanceof AxiosHeaders
      ? request.headers.get('Authorization')
      : (request.headers as Record<string, string>).Authorization;

    expect(authHeader).toBe('Bearer access');
  });

  it('does not attach Authorization header when no session is set', async () => {
    authStore.getState().clearSession();

    const requestHandler = client.interceptors.request.handlers?.[0]?.fulfilled;
    const request = await requestHandler!({ headers: new AxiosHeaders() } as never);

    const authHeader = request.headers instanceof AxiosHeaders
      ? request.headers.get('Authorization')
      : (request.headers as Record<string, string>).Authorization;

    expect(authHeader).toBeUndefined();
  });

  it('defines a default timeout', () => {
    expect((client.defaults as { timeout?: number }).timeout).toBeGreaterThan(0);
  });
});
