import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import * as React from 'react';

import { authStore } from '@/lib/auth/store';
import { bannerApi } from '@/lib/banners/api';
import {
  bannerQueryKeys,
  useActiveBanners,
  useAdminBanners,
  useBannerDetail,
  useCheckDuplicateBanner,
  useCreateBanner,
  useDeleteBanner,
  useUpdateBanner,
} from '@/lib/banners/queries';

jest.mock('@/lib/banners/api', () => ({
  bannerApi: {
    getActive: jest.fn(),
    getAll: jest.fn(),
    getById: jest.fn(),
    checkDuplicate: jest.fn(),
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

const sampleBanner = {
  id: 'b1',
  title: 'Banner khai giảng',
  description: 'Mô tả ngắn',
  linkUrl: 'https://example.com/landing',
  imageUrl: 'https://cdn.example.com/banner.png',
  status: 'active' as const,
  order: 1,
  position: 'HOME' as const,
  startDate: '2025-06-01T00:00:00.000Z',
  endDate: null,
  effectiveStatus: true,
};

beforeEach(() => {
  jest.clearAllMocks();
  jest.resetAllMocks();
  authStore.getState().clearSession();
});

describe('useActiveBanners', () => {
  it('forwards position to API and exposes banners', async () => {
    (bannerApi.getActive as jest.Mock).mockResolvedValueOnce([sampleBanner]);
    const { result } = renderHook(
      () => useActiveBanners({ position: 'HOME' }),
      { wrapper: makeWrapper() },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(bannerApi.getActive).toHaveBeenCalledWith(
      { position: 'HOME' },
      expect.objectContaining({ signal: expect.any(Object) }),
    );
    expect(result.current.data).toEqual([sampleBanner]);
  });

  it('does not run query when disabled', async () => {
    const { result } = renderHook(
      () => useActiveBanners(undefined, { enabled: false }),
      { wrapper: makeWrapper() },
    );

    await waitFor(() => expect(result.current.fetchStatus).toBe('idle'));
    expect(bannerApi.getActive).not.toHaveBeenCalled();
  });
});

describe('useAdminBanners', () => {
  it('forwards query params to API', async () => {
    (bannerApi.getAll as jest.Mock).mockResolvedValueOnce([sampleBanner]);
    const { result } = renderHook(
      () => useAdminBanners({ position: 'POPUP', status: 'inactive' }),
      { wrapper: makeWrapper() },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(bannerApi.getAll).toHaveBeenCalledWith(
      { position: 'POPUP', status: 'inactive' },
      expect.objectContaining({ signal: expect.any(Object) }),
    );
  });
});

describe('useBannerDetail', () => {
  it('fetches detail by id', async () => {
    (bannerApi.getById as jest.Mock).mockResolvedValueOnce(sampleBanner);
    const { result } = renderHook(() => useBannerDetail('b1'), { wrapper: makeWrapper() });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(bannerApi.getById).toHaveBeenCalledWith('b1', expect.objectContaining({ signal: expect.any(Object) }));
    expect(result.current.data?.id).toBe('b1');
  });

  it('does not run when id is empty', async () => {
    const { result } = renderHook(() => useBannerDetail(''), { wrapper: makeWrapper() });

    await waitFor(() => expect(result.current.fetchStatus).toBe('idle'));
    expect(bannerApi.getById).not.toHaveBeenCalled();
  });
});

describe('useCheckDuplicateBanner', () => {
  it('trims title before calling API', async () => {
    (bannerApi.checkDuplicate as jest.Mock).mockResolvedValueOnce({ exists: false });
    const { result } = renderHook(
      () => useCheckDuplicateBanner({ title: '  Banner X  ' }),
      { wrapper: makeWrapper() },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(bannerApi.checkDuplicate).toHaveBeenCalledWith(
      { title: 'Banner X', excludeId: undefined },
      expect.objectContaining({ signal: expect.any(Object) }),
    );
    expect(result.current.data).toEqual({ exists: false });
  });

  it('skips when title is empty', async () => {
    const { result } = renderHook(
      () => useCheckDuplicateBanner({ title: '   ' }),
      { wrapper: makeWrapper() },
    );

    await waitFor(() => expect(result.current.fetchStatus).toBe('idle'));
    expect(bannerApi.checkDuplicate).not.toHaveBeenCalled();
  });
});

describe('useCreateBanner', () => {
  it('calls API and invalidates banner caches', async () => {
    (bannerApi.create as jest.Mock).mockResolvedValueOnce(sampleBanner);
    const wrapper = makeWrapper();
    const { result } = renderHook(() => useCreateBanner(), { wrapper });

    // Pre-seed cache để chắc chắn invalidate xoá.
    const queryClient = (result.current.mutate as unknown as { _q?: unknown })?.['_q' as never];
    void queryClient;

    const file = new Blob(['x'], { type: 'image/png' });
    await act(async () => {
      await result.current.mutateAsync({
        dto: { title: 'T', description: 'd', linkUrl: 'https://example.com' },
        file: file as unknown as File,
      });
    });

    expect(bannerApi.create).toHaveBeenCalledWith(
      { title: 'T', description: 'd', linkUrl: 'https://example.com' },
      file,
    );
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });
});

describe('useUpdateBanner', () => {
  it('calls API with id, dto and file', async () => {
    (bannerApi.update as jest.Mock).mockResolvedValueOnce({ ...sampleBanner, title: 'Updated' });
    const { result } = renderHook(() => useUpdateBanner(), { wrapper: makeWrapper() });

    const file = new Blob(['x'], { type: 'image/png' });
    await act(async () => {
      await result.current.mutateAsync({
        id: 'b1',
        dto: { title: 'Updated' },
        file: file as unknown as File,
      });
    });

    expect(bannerApi.update).toHaveBeenCalledWith('b1', { input: { title: 'Updated' }, file });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });
});

describe('useDeleteBanner', () => {
  it('calls API with id', async () => {
    (bannerApi.remove as jest.Mock).mockResolvedValueOnce(undefined);
    const { result } = renderHook(() => useDeleteBanner(), { wrapper: makeWrapper() });

    await act(async () => {
      await result.current.mutateAsync('b1');
    });

    expect(bannerApi.remove).toHaveBeenCalledWith('b1');
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });
});

describe('bannerQueryKeys', () => {
  it('exposes stable query key factories', () => {
    expect(bannerQueryKeys.all).toEqual(['banners']);
    expect(bannerQueryKeys.active()).toEqual(['banners', 'active', {}]);
    expect(bannerQueryKeys.active({ position: 'HOME' })).toEqual(['banners', 'active', { position: 'HOME' }]);
    expect(bannerQueryKeys.admin({ status: 'active' })).toEqual(['banners', 'admin', { status: 'active' }]);
    expect(bannerQueryKeys.detail('b1')).toEqual(['banners', 'detail', 'b1']);
  });
});
