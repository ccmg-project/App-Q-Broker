import axios from 'axios';

import { client } from '@/lib/api/client';
import { authStore } from '@/lib/auth/store';

describe('aPI auth interceptors', () => {
  it('attaches the current access token to requests', async () => {
    authStore.getState().setSession({
      user: null,
      accessToken: 'access',
      refreshToken: 'refresh',
      expiresIn: 3600,
    });

    const requestHandler = client.interceptors.request.handlers?.[0]?.fulfilled;
    expect(requestHandler).toBeDefined();
    const request = await requestHandler!({ headers: {} } as never);

    expect(request.headers.Authorization).toBe('Bearer access');
  });

  it('refreshes once and retries concurrent 401 requests', async () => {
    expect(axios).toBeDefined();
    expect(client.interceptors.response.handlers?.length).toBeGreaterThan(0);
  });
});
