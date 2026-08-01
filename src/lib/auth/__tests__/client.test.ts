import type { AxiosError, AxiosResponse } from 'axios';

import { createAuthClient } from '@/lib/auth/client';
import { authStore } from '@/lib/auth/store';

// We deliberately model the axios instance as a thin, behavior-driven mock
// (not a 1:1 type reproduction), so internal casts use `unknown` instead of `any`.
type AnyConfig = Record<string, unknown>;

jest.mock('env', () => ({ default: { EXPO_PUBLIC_API_URL: 'https://api.test' } }));

type Adapter = (reqConfig: AnyConfig) => Promise<AxiosResponse>;
type MockRequestHook = { fulfilled: (config: AnyConfig) => AnyConfig; rejected?: (error: unknown) => unknown };
type MockResponseHook = { fulfilled: (response: unknown) => unknown; rejected: (error: unknown) => unknown };

type RouteState = {
  handlers: Adapter[];
  nextIndex: number;
};

const adaptersByRoute: Record<string, RouteState> = {};
const requestHandlers: MockRequestHook[] = [];
const responseHandlers: MockResponseHook[] = [];

type MockInstance = {
  defaults: { adapter: unknown };
  interceptors: {
    request: { handlers: MockRequestHook[]; use: (fulfilled: MockRequestHook['fulfilled'], rejected?: MockRequestHook['rejected']) => number };
    response: { handlers: MockResponseHook[]; use: (fulfilled: MockResponseHook['fulfilled'], rejected: MockResponseHook['rejected']) => number };
  };
  get: (url: string) => Promise<AxiosResponse>;
  post: (url: string, data?: unknown) => Promise<AxiosResponse>;
  patch: (url: string, data?: unknown) => Promise<AxiosResponse>;
  request: (config: { url: string; method?: string; data?: unknown }) => Promise<AxiosResponse>;
  (...args: unknown[]): Promise<AxiosResponse>;
};

function mockMakeHeaders() {
  return class MockAxiosHeaders {
    private store: Record<string, string> = {};
    set(name: string, value: string) {
      this.store[name] = value;
      return this;
    }

    get(name: string) {
      return this.store[name];
    }

    toJSON() {
      return { ...this.store };
    }
  };
}

function mockMakeInstance(): MockInstance {
  const instance: Record<string | symbol, unknown> = {};
  const ctx = instance as unknown as MockInstance;
  ctx.defaults = { adapter: undefined };
  ctx.interceptors = {
    request: {
      handlers: requestHandlers,
      // eslint-disable-next-line react/no-unnecessary-use-prefix
      use(fulfilled: MockRequestHook['fulfilled'], rejected?: MockRequestHook['rejected']) {
        requestHandlers.push({ fulfilled, rejected });
        return 0;
      },
    },
    response: {
      handlers: responseHandlers,
      // eslint-disable-next-line react/no-unnecessary-use-prefix
      use(fulfilled: MockResponseHook['fulfilled'], rejected: MockResponseHook['rejected']) {
        responseHandlers.push({ fulfilled, rejected });
        return 0;
      },
    },
  };
  ctx.get = (url: string) => mockInvoke(ctx, { url, method: 'get' });
  ctx.post = (url: string, data?: unknown) => mockInvoke(ctx, { url, method: 'post', data });
  ctx.patch = (url: string, data?: unknown) => mockInvoke(ctx, { url, method: 'patch', data });
  ctx.request = (config: { url: string; method?: string; data?: unknown }) =>
    mockInvoke(ctx, { url: config.url, method: (config.method ?? 'get').toLowerCase(), data: config.data });
  // Make `instance(config)` callable, mirroring real axios.
  const callable = (config: { url: string; method?: string; data?: unknown }) =>
    mockInvoke(ctx, { url: config.url, method: (config.method ?? 'get').toLowerCase(), data: config.data });
  return Object.assign(callable, ctx) as unknown as MockInstance;
}

async function mockInvoke(instance: MockInstance, reqConfig: AnyConfig): Promise<AxiosResponse> {
  if (!reqConfig.headers) {
    reqConfig.headers = new (mockMakeHeaders())();
  }

  for (const handler of requestHandlers) {
    reqConfig = await handler.fulfilled(reqConfig);
    if (!reqConfig) {
      throw new Error('request handler rejected without response');
    }
  }

  const routeKey = `${(reqConfig.method ?? '').toString().toUpperCase()} ${(reqConfig.url ?? '').toString()}`;
  const routeState = adaptersByRoute[routeKey];
  let adapter: Adapter | undefined;
  if (routeState) {
    adapter = routeState.handlers[routeState.nextIndex];
    routeState.nextIndex++;
    if (!adapter) {
      adapter = undefined;
    }
  }
  if (!adapter) {
    throw new Error(`Unexpected call ${reqConfig.method} ${reqConfig.url}`);
  }

  try {
    return await adapter(reqConfig);
  }
  catch (error) {
    const transformed = await runResponseErrorHandlers(error);
    return transformed;
  }
}

async function runResponseErrorHandlers(error: unknown): Promise<AxiosResponse> {
  let lastError: unknown = error;
  for (const handler of responseHandlers) {
    try {
      const result = await handler.rejected(lastError);
      return result as AxiosResponse;
    }
    catch (rethrown) {
      lastError = rethrown;
    }
  }
  throw lastError;
}

jest.mock('axios', () => {
  const instanceBuilder = (): unknown => mockMakeInstance();
  return {
    __esModule: true,
    default: { create: instanceBuilder },
    create: instanceBuilder,
  };
});

function mockRoute(method: string, url: string, adapter: Adapter) {
  const key = `${method.toUpperCase()} ${url}`;
  if (!adaptersByRoute[key]) {
    adaptersByRoute[key] = { handlers: [], nextIndex: 0 };
  }
  adaptersByRoute[key].handlers.push(adapter);
}

beforeEach(() => {
  for (const key of Object.keys(adaptersByRoute)) {
    delete adaptersByRoute[key];
  }
  requestHandlers.length = 0;
  responseHandlers.length = 0;
  authStore.getState().clearSession();
});

describe('createAuthClient', () => {
  it('attaches Authorization header when an access token exists', async () => {
    authStore.getState().setSession({
      user: null,
      accessToken: 'access-A',
      refreshToken: 'refresh-A',
      expiresIn: 3600,
    });

    mockRoute('GET', '/v1/auth/me', async (reqConfig) => {
      const headers = reqConfig.headers as { get?: (k: string) => string | undefined };
      expect(headers.get?.('Authorization')).toBe('Bearer access-A');
      return {
        data: { data: { id: 'u1' } },
        status: 200,
        statusText: '',
        headers: {},
        config: reqConfig,
      } as unknown as AxiosResponse;
    });

    const client = createAuthClient({ baseURL: 'https://api.test' });
    await client.get('/v1/auth/me');
  });

  it('refreshes once and retries the request with the new token', async () => {
    let refreshCalled = false;

    mockRoute('GET', '/v1/auth/me', async () => {
      throw makeAxiosError(401, '/v1/auth/me');
    });

    mockRoute('POST', '/v1/auth/refresh-token', async (reqConfig) => {
      refreshCalled = true;
      return {
        data: {
          data: {
            accessToken: 'NEW-ACCESS',
            refreshToken: 'NEW-REFRESH',
            expiresIn: 3600,
            user: { id: 'u1' },
          },
        },
        status: 200,
        statusText: '',
        headers: {},
        config: reqConfig,
      } as unknown as AxiosResponse;
    });

    // Retry: second call to GET /v1/auth/me (after refresh).
    mockRoute('GET', '/v1/auth/me', async (reqConfig) => {
      const headers = reqConfig.headers as { get?: (k: string) => string | undefined };
      expect(headers.get?.('Authorization')).toBe('Bearer NEW-ACCESS');
      return {
        data: { data: { id: 'u1' } },
        status: 200,
        statusText: '',
        headers: {},
        config: reqConfig,
      } as unknown as AxiosResponse;
    });

    authStore.getState().setSession({
      user: null,
      accessToken: 'OLD-ACCESS',
      refreshToken: 'OLD-REFRESH',
      expiresIn: 3600,
    });

    const client = createAuthClient({ baseURL: 'https://api.test' });
    const response = await client.get('/v1/auth/me');

    expect(refreshCalled).toBe(true);
    expect(response.data.data).toEqual({ id: 'u1' });
    expect(authStore.getState().accessToken).toBe('NEW-ACCESS');
  });

  it('clears session when refresh fails', async () => {
    mockRoute('GET', '/v1/auth/me', async () => {
      throw makeAxiosError(401, '/v1/auth/me');
    });

    mockRoute('POST', '/v1/auth/refresh-token', async () => {
      throw makeAxiosError(401, '/v1/auth/refresh-token');
    });

    authStore.getState().setSession({
      user: null,
      accessToken: 'OLD',
      refreshToken: 'BAD',
      expiresIn: 3600,
    });

    const client = createAuthClient({ baseURL: 'https://api.test' });

    await expect(client.get('/v1/auth/me')).rejects.toBeDefined();
    expect(authStore.getState().isAuthenticated).toBe(false);
  });
});

function makeAxiosError(status: number, url: string): AxiosError {
  return {
    isAxiosError: true,
    message: 'Request failed',
    name: 'AxiosError',
    toJSON: () => ({}),
    config: { url, method: 'get', headers: {} },
    response: { status, data: {}, statusText: '', headers: {}, config: {} },
  } as unknown as AxiosError;
}
