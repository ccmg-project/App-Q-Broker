import { getAuthHttpClient } from '@/lib/auth/client';
import { authStore } from '@/lib/auth/store';
import { essayApi } from '@/lib/essays/api';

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

const sampleEssayDoc = {
  _id: '664a1b2c3d4e5f6a7b8c9d0e',
  id: '664a1b2c3d4e5f6a7b8c9d0e',
  content: 'Hợp đồng dân sự là sự thỏa thuận giữa các bên...',
  tag: 'hợp đồng',
  category: 'CO_SO',
  topicNumber: 3,
  keywords: ['hợp đồng', 'dân sự'],
  annotations: [
    {
      term: 'hợp đồng',
      dictionaryId: 'dic-1',
      startIndex: 0,
      endIndex: 9,
      field: 'content',
    },
  ],
  isVerified: true,
  isLawUpdating: false,
  isPriority: false,
  lastEditedBy: {
    id: 'u-1',
    username: 'admin',
    displayName: 'Admin',
  },
  createdAt: '2026-04-19T07:00:00.000Z',
  updatedAt: '2026-04-19T08:00:00.000Z',
};

beforeEach(() => {
  jest.clearAllMocks();
  authStore.getState().clearSession();
  (getAuthHttpClient as jest.Mock).mockReturnValue(buildClient());
});

describe('essayApi.getAll', () => {
  it('calls /v1/essays and maps response to domain Essays', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({ data: { data: [sampleEssayDoc] } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await essayApi.getAll();

    expect(client.get).toHaveBeenCalledWith(
      '/v1/essays',
      expect.objectContaining({ params: {} }),
    );
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('664a1b2c3d4e5f6a7b8c9d0e');
    expect(result[0].category).toBe('CO_SO');
    expect(result[0].topicNumber).toBe(3);
    expect(result[0].annotations[0].term).toBe('hợp đồng');
    expect(result[0].lastEditedBy?.username).toBe('admin');
  });

  it('forwards category and search as query params', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({ data: { data: [] } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    await essayApi.getAll({ category: 'CHUYEN_MON', search: '  hợp đồng dân sự  ' });

    expect(client.get).toHaveBeenCalledWith(
      '/v1/essays',
      expect.objectContaining({
        params: { category: 'CHUYEN_MON', search: 'hợp đồng dân sự' },
      }),
    );
  });

  it('omits empty search from params', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({ data: { data: [] } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    await essayApi.getAll({ category: 'CO_SO', search: '   ' });

    expect(client.get).toHaveBeenCalledWith(
      '/v1/essays',
      expect.objectContaining({ params: { category: 'CO_SO' } }),
    );
  });

  it('returns empty array when payload is not an array', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({ data: { data: null } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await essayApi.getAll();
    expect(result).toEqual([]);
  });

  it('falls back to _id when virtual id is missing', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({
      data: { data: [{ ...sampleEssayDoc, id: undefined, _id: 'fallback-id' }] },
    });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await essayApi.getAll();
    expect(result[0].id).toBe('fallback-id');
  });
});

describe('essayApi.getCategories', () => {
  it('calls /v1/essays/category and returns categories', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({
      data: { data: { categories: ['CO_SO', 'CHUYEN_MON'] } },
    });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await essayApi.getCategories();
    expect(client.get).toHaveBeenCalledWith('/v1/essays/category', undefined);
    expect(result.categories).toEqual(['CO_SO', 'CHUYEN_MON']);
  });

  it('returns empty categories when payload missing', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({ data: { data: null } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await essayApi.getCategories();
    expect(result).toEqual({ categories: [] });
  });
});

describe('essayApi.getById', () => {
  it('encodes id and returns mapped essay', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({ data: { data: sampleEssayDoc } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    // eslint-disable-next-line testing-library/no-await-sync-queries
    const essay = await essayApi.getById('abc/123');

    expect(client.get).toHaveBeenCalledWith('/v1/essays/abc%2F123', undefined);
    expect(essay.id).toBe('664a1b2c3d4e5f6a7b8c9d0e');
    expect(essay.topicNumber).toBe(3);
  });
});

describe('essayApi.create', () => {
  it('sends POST /v1/essays with dto payload', async () => {
    const client = buildClient();
    client.post.mockResolvedValueOnce({ data: { data: sampleEssayDoc } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await essayApi.create({
      content: 'Hợp đồng dân sự là sự thỏa thuận giữa các bên...',
      category: 'CO_SO',
      topicNumber: 3,
      keywords: ['hợp đồng', 'dân sự'],
      isVerified: true,
    });

    expect(client.post).toHaveBeenCalledWith(
      '/v1/essays',
      expect.objectContaining({ category: 'CO_SO', topicNumber: 3 }),
      undefined,
    );
    expect(result.id).toBe('664a1b2c3d4e5f6a7b8c9d0e');
  });
});

describe('essayApi.update', () => {
  it('sends PATCH /v1/essays/:id with partial dto', async () => {
    const client = buildClient();
    client.patch.mockResolvedValueOnce({ data: { data: { ...sampleEssayDoc, isVerified: true } } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await essayApi.update('abc/123', { isVerified: true });

    expect(client.patch).toHaveBeenCalledWith(
      '/v1/essays/abc%2F123',
      { isVerified: true },
      undefined,
    );
    expect(result.id).toBe('664a1b2c3d4e5f6a7b8c9d0e');
    expect(result.isVerified).toBe(true);
  });
});

describe('essayApi.remove', () => {
  it('sends DELETE and returns server message', async () => {
    const client = buildClient();
    client.delete.mockResolvedValueOnce({
      data: { data: { message: 'Xóa bài luận thành công' } },
    });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await essayApi.remove('abc/123');

    expect(client.delete).toHaveBeenCalledWith('/v1/essays/abc%2F123', undefined);
    expect(result).toEqual({ message: 'Xóa bài luận thành công' });
  });

  it('falls back to default message when payload is missing', async () => {
    const client = buildClient();
    client.delete.mockResolvedValueOnce({ data: { data: null } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await essayApi.remove('abc');
    expect(result.message).toBe('Xóa bài luận thành công');
  });
});

describe('auth header propagation', () => {
  it('uses the shared auth http client for every call', async () => {
    const client = buildClient();
    client.get.mockResolvedValue({ data: { data: [] } });
    client.post.mockResolvedValue({ data: { data: sampleEssayDoc } });
    client.patch.mockResolvedValue({ data: { data: sampleEssayDoc } });
    client.delete.mockResolvedValue({ data: { data: { message: 'ok' } } });
    (getAuthHttpClient as jest.Mock).mockReturnValue(client);

    await essayApi.getAll();
    await essayApi.getCategories();
    essayApi.getById('x');
    await essayApi.create({ content: 'long enough content here', category: 'CO_SO' });
    await essayApi.update('x', { tag: 'updated' });
    await essayApi.remove('x');

    expect((getAuthHttpClient as jest.Mock).mock.calls.length).toBeGreaterThanOrEqual(6);
  });
});
