import { AxiosHeaders } from 'axios';

import { getAuthHttpClient } from '@/lib/auth/client';
import { authStore } from '@/lib/auth/store';
import { topicApi } from '@/lib/topics/api';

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

// Mẫu document BE trả về từ GET /v1/topics (TopicService.mapTopic).
const sampleTopicDoc = {
  id: '6a675b07b5355a06f530ac28',
  topicNumber: 1,
  category: 'CO_SO',
  imageUrl: 'https://d1ag5lbwvw0u26.cloudfront.net/common-images/cd1.png',
  topicName: 'Chuyên đề 1: Các quy định pháp luật về kinh doanh bất động sản',
  description: 'Các quy định pháp luật về kinh doanh bất động sản',
  translations: {
    vi: {
      topicName: 'Chuyên đề 1: Các quy định pháp luật về kinh doanh bất động sản',
      description: 'Các quy định pháp luật về kinh doanh bất động sản',
    },
  },
  createdAt: '2026-07-01T00:00:00.000Z',
  updatedAt: '2026-07-01T00:00:00.000Z',
};

beforeEach(() => {
  jest.clearAllMocks();
  authStore.getState().clearSession();
  (getAuthHttpClient as jest.Mock).mockReturnValue(buildClient());
});

describe('topicApi.getAll', () => {
  it('calls /v1/topics and maps response to TopicListResult', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({
      data: {
        data: {
          data: [sampleTopicDoc],
          total: 1,
          page: 1,
          limit: 50,
          totalPages: 1,
        },
      },
    });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await topicApi.getAll({ limit: 50, sortBy: 'topicNumber' });

    expect(client.get).toHaveBeenCalledWith(
      '/v1/topics',
      expect.objectContaining({ params: { limit: '50', sortBy: 'topicNumber' } }),
    );
    expect(result.topics).toHaveLength(1);
    expect(result.topics[0].id).toBe('6a675b07b5355a06f530ac28');
    expect(result.topics[0].topicName).toContain('Các quy định pháp luật');
    expect(result.topics[0].imageUrl).toBe(
      'https://d1ag5lbwvw0u26.cloudfront.net/common-images/cd1.png',
    );
    expect(result.total).toBe(1);
    expect(result.page).toBe(1);
    expect(result.limit).toBe(50);
    expect(result.totalPages).toBe(1);
  });

  it('forwards category and topicNumber filters', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({
      data: { data: { data: [], total: 0, page: 1, limit: 20, totalPages: 0 } },
    });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    await topicApi.getAll({ category: 'CO_SO', topicNumber: 1 });

    expect(client.get).toHaveBeenCalledWith(
      '/v1/topics',
      expect.objectContaining({ params: { category: 'CO_SO', topicNumber: '1' } }),
    );
  });

  it('returns empty list when payload is not an array', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({
      data: { data: { data: null, total: 0, page: 1, limit: 20, totalPages: 0 } },
    });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await topicApi.getAll();

    expect(result.topics).toEqual([]);
    expect(result.total).toBe(0);
  });

  it('falls back to _id when virtual id is missing', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({
      data: {
        data: {
          data: [{ ...sampleTopicDoc, id: undefined, _id: 'fallback-id' }],
          total: 1,
          page: 1,
          limit: 20,
          totalPages: 1,
        },
      },
    });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    const result = await topicApi.getAll();
    expect(result.topics[0].id).toBe('fallback-id');
  });
});

describe('topicApi.getById', () => {
  it('encodes id in path and returns mapped topic', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({ data: { data: sampleTopicDoc } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    // eslint-disable-next-line testing-library/no-await-sync-queries
    const topic = await topicApi.getById('6a675b07b5355a06f530ac28');

    expect(client.get).toHaveBeenCalledWith(
      '/v1/topics/6a675b07b5355a06f530ac28',
      undefined,
    );
    expect(topic.id).toBe('6a675b07b5355a06f530ac28');
    expect(topic.category).toBe('CO_SO');
    expect(topic.translations.vi.topicName).toContain('Chuyên đề 1');
  });

  it('uRL-encodes special characters in id', async () => {
    const client = buildClient();
    client.get.mockResolvedValueOnce({ data: { data: { ...sampleTopicDoc, id: 'abc/123' } } });
    (getAuthHttpClient as jest.Mock).mockReturnValueOnce(client);

    // eslint-disable-next-line testing-library/no-await-sync-queries
    await topicApi.getById('abc/123');

    expect(client.get).toHaveBeenCalledWith(
      '/v1/topics/abc%2F123',
      undefined,
    );
  });
});

describe('auth header propagation', () => {
  it('uses the shared auth http client for every call', async () => {
    const client = buildClient();
    client.get.mockResolvedValue({ data: { data: { data: [], total: 0, page: 1, limit: 20, totalPages: 0 } } });
    (getAuthHttpClient as jest.Mock).mockReturnValue(client);

    await topicApi.getAll();
    // eslint-disable-next-line testing-library/no-await-sync-queries
    await topicApi.getById('x');

    expect(getAuthHttpClient).toHaveBeenCalled();
    expect((getAuthHttpClient as jest.Mock).mock.calls.length).toBeGreaterThanOrEqual(2);
    const headers = new AxiosHeaders();
    void headers;
  });
});
