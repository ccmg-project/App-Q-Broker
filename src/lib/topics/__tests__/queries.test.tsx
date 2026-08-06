import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react-native';
import * as React from 'react';

import { authStore } from '@/lib/auth/store';
import { topicApi } from '@/lib/topics/api';
import {
  topicQueryKeys,
  useTopic,
  useTopics,
} from '@/lib/topics/queries';

jest.mock('@/lib/topics/api', () => ({
  topicApi: {
    getAll: jest.fn(),
    getById: jest.fn(),
  },
}));

function makeWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });
  return ({ children }: { children: React.ReactNode }) =>
    React.createElement(QueryClientProvider, { client: queryClient }, children);
}

const sampleTopic = {
  id: '6a675b07b5355a06f530ac28',
  topicNumber: 1,
  category: 'CO_SO' as const,
  imageUrl: 'https://d1ag5lbwvw0u26.cloudfront.net/common-images/cd1.png',
  topicName: 'Chuyên đề 1: Các quy định pháp luật về kinh doanh bất động sản',
  description: 'Các quy định pháp luật về kinh doanh bất động sản',
  translations: {
    vi: {
      topicName: 'Chuyên đề 1: Các quy định pháp luật về kinh doanh bất động sản',
      description: 'Các quy định pháp luật về kinh doanh bất động sản',
    },
  },
};

const sampleList = {
  topics: [sampleTopic],
  total: 1,
  page: 1,
  limit: 50,
  totalPages: 1,
};

beforeEach(() => {
  jest.clearAllMocks();
  jest.resetAllMocks();
  authStore.getState().clearSession();
});

describe('useTopics', () => {
  it('forwards query params to API and exposes list result', async () => {
    (topicApi.getAll as jest.Mock).mockResolvedValueOnce(sampleList);
    const { result } = renderHook(
      () => useTopics({ limit: 50, sortBy: 'topicNumber' }),
      { wrapper: makeWrapper() },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(topicApi.getAll).toHaveBeenCalledWith(
      { limit: 50, sortBy: 'topicNumber' },
      expect.objectContaining({ signal: expect.any(Object) }),
    );
    expect(result.current.data?.topics).toEqual([sampleTopic]);
    expect(result.current.data?.total).toBe(1);
  });

  it('does not run query when disabled', async () => {
    const { result } = renderHook(
      () => useTopics(undefined, { enabled: false }),
      { wrapper: makeWrapper() },
    );

    await waitFor(() => expect(result.current.fetchStatus).toBe('idle'));
    expect(topicApi.getAll).not.toHaveBeenCalled();
  });
});

describe('useTopic', () => {
  it('fetches detail by id', async () => {
    (topicApi.getById as jest.Mock).mockResolvedValueOnce(sampleTopic);
    const { result } = renderHook(
      () => useTopic('6a675b07b5355a06f530ac28'),
      { wrapper: makeWrapper() },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(topicApi.getById).toHaveBeenCalledWith(
      '6a675b07b5355a06f530ac28',
      expect.objectContaining({ signal: expect.any(Object) }),
    );
    expect(result.current.data?.id).toBe('6a675b07b5355a06f530ac28');
    expect(result.current.data?.category).toBe('CO_SO');
  });

  it('does not run when id is empty', async () => {
    const { result } = renderHook(() => useTopic(''), { wrapper: makeWrapper() });

    await waitFor(() => expect(result.current.fetchStatus).toBe('idle'));
    expect(topicApi.getById).not.toHaveBeenCalled();
  });
});

describe('topicQueryKeys', () => {
  it('exposes stable query key factories', () => {
    expect(topicQueryKeys.all).toEqual(['topics']);
    expect(topicQueryKeys.list()).toEqual(['topics', 'list', {}]);
    expect(topicQueryKeys.list({ category: 'CO_SO' })).toEqual([
      'topics',
      'list',
      { category: 'CO_SO' },
    ]);
    expect(topicQueryKeys.detail('abc')).toEqual(['topics', 'detail', 'abc']);
  });
});
