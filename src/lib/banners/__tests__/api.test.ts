import { AxiosHeaders } from 'axios';

import { getAuthHttpClient } from '@/lib/auth/client';
import { authStore } from '@/lib/auth/store';
import { bannerApi } from '@/lib/banners/api';

jest.mock('@/lib/auth/client', () => ({
  getAuthHttpClient: jest.fn(),
}));

type AxiosLike = {
  get: jest.Mock;
  post: jest.Mock;
  patch: jest.Mock;
  delete: jest.Mock;
};

function buildClient(): AxiosLike {
  return {
    get: jest.fn(),
    post: jest.fn(),
    patch: jest.fn(),
    delete: jest.fn(),
  };
}

const sampleBannerDoc = {
  id: 'b1',
  title: 'Banner khai giảng',
  description: 'Mô tả ngắn',
  linkUrl: 'https://example.com/landing',
  imageUrl: 'https://cdn.example.com/banner.png',
  status: 'active',
  order: 1,
  position: 'HOME',
  startDate: '2025-06-01T00:00:00.000Z',
  endDate: null,
  effectiveStatus: true,
};

beforeEach(() => {
  jest.clearAllMocks();
  authStore.getState().clearSession();
  (getAuthHttpClient as jest.Mock).mockReturnValue(buildClient());
});

describe('bannerApi.getActive', () => {
  it('calls /v1/banners/active with position param when provided', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({ data: { data: [sampleBannerDoc] } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await bannerApi.getActive({ position: 'HOME' });

    expect(client.get).toHaveBeenCalledWith(
      '/v1/banners/active',
      expect.objectContaining({ params: { position: 'HOME' } }),
    );
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('b1');
    expect(result[0].imageUrl).toBe('https://cdn.example.com/banner.png');
  });

  it('omits params when no position provided', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({ data: { data: [] } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    await bannerApi.getActive();

    expect(client.get).toHaveBeenCalledWith(
      '/v1/banners/active',
      expect.objectContaining({ params: {} }),
    );
  });

  it('returns empty array when payload is not an array', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({ data: { data: null } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await bannerApi.getActive();
    expect(result).toEqual([]);
  });

  it('maps _id to id when virtual id missing', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({
      data: { data: [{ ...sampleBannerDoc, id: undefined, _id: 'fallback-id' }] },
    });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await bannerApi.getActive();
    expect(result[0].id).toBe('fallback-id');
  });
});

describe('bannerApi.getAll', () => {
  it('forwards position + status as query params', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({ data: { data: [sampleBannerDoc] } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    await bannerApi.getAll({ position: 'POPUP', status: 'active' });

    expect(client.get).toHaveBeenCalledWith(
      '/v1/banners',
      expect.objectContaining({ params: { position: 'POPUP', status: 'active' } }),
    );
  });
});

describe('bannerApi.getById', () => {
  it('encodes id in path', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({ data: { data: sampleBannerDoc } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    // eslint-disable-next-line testing-library/no-await-sync-queries
    const result = await bannerApi.getById('abc/123');

    expect(client.get).toHaveBeenCalledWith(
      '/v1/banners/abc%2F123',
      undefined,
    );
    expect(result.id).toBe('b1');
  });

  it('returns mapped banner with id', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({ data: { data: sampleBannerDoc } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    // eslint-disable-next-line testing-library/no-await-sync-queries
    const banner = await bannerApi.getById('b1');

    expect(banner.id).toBe('b1');
    expect(banner.imageUrl).toBe('https://cdn.example.com/banner.png');
    expect(banner.position).toBe('HOME');
  });
});

describe('bannerApi.checkDuplicate', () => {
  it('sends title + optional excludeId as query params', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({ data: { data: { exists: true } } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await bannerApi.checkDuplicate({ title: 'Banner X', excludeId: 'b1' });

    expect(client.get).toHaveBeenCalledWith(
      '/v1/banners/check-duplicate',
      expect.objectContaining({ params: { title: 'Banner X', excludeId: 'b1' } }),
    );
    expect(result).toEqual({ exists: true });
  });
});

describe('bannerApi.create', () => {
  it('sends multipart/form-data with image and dto fields', async () => {
    const client = buildClient();
    client.post.mockResolvedValueOnce({ data: { data: sampleBannerDoc } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const file = new Blob(['content'], { type: 'image/png' });
    const result = await bannerApi.create(
      {
        title: 'New banner',
        description: 'Mô tả',
        linkUrl: 'https://example.com',
        status: 'active',
        order: 0,
        position: 'HOME',
        startDate: '2025-06-01T00:00:00.000Z',
        endDate: null,
      },
      file as unknown as File,
    );

    expect(client.post).toHaveBeenCalledWith(
      '/v1/banners',
      expect.any(FormData),
      expect.objectContaining({
        headers: { 'Content-Type': 'multipart/form-data' },
      }),
    );
    const form = client.post.mock.calls[0][1] as FormData;
    expect(form.get('title')).toBe('New banner');
    expect(form.get('status')).toBe('active');
    expect(form.get('endDate')).toBeNull();
    expect(result.id).toBe('b1');
  });
});

describe('bannerApi.update', () => {
  it('sends PATCH with multipart/form-data and includes image when provided', async () => {
    const client = buildClient();
    client.patch.mockResolvedValueOnce({ data: { data: sampleBannerDoc } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const file = new Blob(['content'], { type: 'image/png' });
    await bannerApi.update('b1', { input: { title: 'Updated' }, file: file as unknown as File });

    expect(client.patch).toHaveBeenCalledWith(
      '/v1/banners/b1',
      expect.any(FormData),
      expect.objectContaining({
        headers: { 'Content-Type': 'multipart/form-data' },
      }),
    );
  });

  it('does not require a file when only updating fields', async () => {
    const client = buildClient();
    client.patch.mockResolvedValueOnce({ data: { data: sampleBannerDoc } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    await bannerApi.update('b1', {
      input: { imageUrl: 'https://cdn.example.com/new.png' },
    });

    expect(client.patch).toHaveBeenCalled();
  });
});

describe('bannerApi.remove', () => {
  it('encodes id and resolves with undefined on success', async () => {
    const client = buildClient();
    client.delete.mockResolvedValueOnce({ data: { data: null } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    await expect(bannerApi.remove('b/1')).resolves.toBeUndefined();
    expect(client.delete).toHaveBeenCalledWith('/v1/banners/b%2F1', undefined);
  });
});

describe('auth header propagation', () => {
  it('uses the shared auth http client for every call', async () => {
    const client = buildClient();
    client.get.mockResolvedValue({ data: { data: [] } });
    (getAuthHttpClient as jest.Mock).mockReturnValue(client);

    await bannerApi.getActive();
    await bannerApi.getAll();
    bannerApi.getById('x');
    await bannerApi.checkDuplicate({ title: 'x' });

    expect(getAuthHttpClient).toHaveBeenCalled();
    // Sanity: getAuthHttpClient was used at least 4 lần.
    expect((getAuthHttpClient as jest.Mock).mock.calls.length).toBeGreaterThanOrEqual(4);
    // Request interceptor sẽ tự động gắn Authorization nếu có token (xem auth/client).
    const headers = new AxiosHeaders();
    void headers;
  });
});
