import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import * as React from 'react';

import { authStore } from '@/lib/auth/store';
import { essayApi } from '@/lib/essays/api';
import {
  essayQueryKeys,
  useCreateEssay,
  useDeleteEssay,
  useEssayCategories,
  useEssayDetail,
  useEssays,
  useUpdateEssay,
} from '@/lib/essays/queries';

jest.mock('@/lib/essays/api', () => ({
  essayApi: {
    getAll: jest.fn(),
    getCategories: jest.fn(),
    getById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  },
}));

function makeWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  return ({ children }: { children: React.ReactNode }) =>
    React.createElement(QueryClientProvider, { client: queryClient }, children);
}

const sampleEssay = {
  id: '664a1b2c3d4e5f6a7b8c9d0e',
  content: 'Hợp đồng dân sự là sự thỏa thuận giữa các bên...',
  tag: 'hợp đồng',
  category: 'CO_SO' as const,
  topicNumber: 3,
  keywords: ['hợp đồng'],
  annotations: [],
  isVerified: false,
  isLawUpdating: false,
  isPriority: false,
  lastEditedBy: null,
  createdAt: '2026-04-19T07:00:00.000Z',
  updatedAt: '2026-04-19T08:00:00.000Z',
};

beforeEach(() => {
  jest.clearAllMocks();
  jest.resetAllMocks();
  authStore.getState().clearSession();
});

describe('useEssays', () => {
  it('forwards category and search to API', async () => {
    (essayApi.getAll as jest.Mock).mockResolvedValueOnce([sampleEssay]);
    const { result } = renderHook(
      () => useEssays({ category: 'CHUYEN_MON', search: 'môi giới' }),
      { wrapper: makeWrapper() },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(essayApi.getAll).toHaveBeenCalledWith(
      { category: 'CHUYEN_MON', search: 'môi giới' },
      expect.objectContaining({ signal: expect.any(Object) }),
    );
    expect(result.current.data).toEqual([sampleEssay]);
  });

  it('does not run query when disabled', async () => {
    const { result } = renderHook(
      () => useEssays(undefined, { enabled: false }),
      { wrapper: makeWrapper() },
    );

    await waitFor(() => expect(result.current.fetchStatus).toBe('idle'));
    expect(essayApi.getAll).not.toHaveBeenCalled();
  });
});

describe('useEssayCategories', () => {
  it('fetches categories and returns payload', async () => {
    (essayApi.getCategories as jest.Mock).mockResolvedValueOnce({
      categories: ['CO_SO', 'CHUYEN_MON'],
    });
    const { result } = renderHook(() => useEssayCategories(), { wrapper: makeWrapper() });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(essayApi.getCategories).toHaveBeenCalledWith(
      expect.objectContaining({ signal: expect.any(Object) }),
    );
    expect(result.current.data).toEqual({ categories: ['CO_SO', 'CHUYEN_MON'] });
  });
});

describe('useEssayDetail', () => {
  it('fetches detail by id', async () => {
    (essayApi.getById as jest.Mock).mockResolvedValueOnce(sampleEssay);
    const { result } = renderHook(() => useEssayDetail('abc'), { wrapper: makeWrapper() });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(essayApi.getById).toHaveBeenCalledWith(
      'abc',
      expect.objectContaining({ signal: expect.any(Object) }),
    );
    expect(result.current.data?.id).toBe('664a1b2c3d4e5f6a7b8c9d0e');
  });

  it('does not run when id is empty', async () => {
    const { result } = renderHook(() => useEssayDetail(''), { wrapper: makeWrapper() });

    await waitFor(() => expect(result.current.fetchStatus).toBe('idle'));
    expect(essayApi.getById).not.toHaveBeenCalled();
  });
});

describe('useCreateEssay', () => {
  it('calls API and invalidates caches', async () => {
    (essayApi.create as jest.Mock).mockResolvedValueOnce(sampleEssay);
    const { result } = renderHook(() => useCreateEssay(), { wrapper: makeWrapper() });

    await act(async () => {
      await result.current.mutateAsync({
        content: 'Long enough content here',
        category: 'CO_SO',
      });
    });

    expect(essayApi.create).toHaveBeenCalledWith({
      content: 'Long enough content here',
      category: 'CO_SO',
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });
});

describe('useUpdateEssay', () => {
  it('calls API with id and dto', async () => {
    (essayApi.update as jest.Mock).mockResolvedValueOnce({
      ...sampleEssay,
      isVerified: true,
    });
    const { result } = renderHook(() => useUpdateEssay(), { wrapper: makeWrapper() });

    await act(async () => {
      await result.current.mutateAsync({ id: 'abc', dto: { isVerified: true } });
    });

    expect(essayApi.update).toHaveBeenCalledWith('abc', { isVerified: true });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });
});

describe('useDeleteEssay', () => {
  it('calls API with id and invalidates caches', async () => {
    (essayApi.remove as jest.Mock).mockResolvedValueOnce({ message: 'Xóa thành công' });
    const { result } = renderHook(() => useDeleteEssay(), { wrapper: makeWrapper() });

    await act(async () => {
      await result.current.mutateAsync('abc');
    });

    expect(essayApi.remove).toHaveBeenCalledWith('abc');
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });
});

describe('essayQueryKeys', () => {
  it('exposes stable query key factories', () => {
    expect(essayQueryKeys.all).toEqual(['essays']);
    expect(essayQueryKeys.list()).toEqual(['essays', 'list', {}]);
    expect(essayQueryKeys.list({ category: 'CO_SO' })).toEqual([
      'essays',
      'list',
      { category: 'CO_SO' },
    ]);
    expect(essayQueryKeys.categories()).toEqual(['essays', 'categories']);
    expect(essayQueryKeys.detail('abc')).toEqual(['essays', 'detail', 'abc']);
  });
});
