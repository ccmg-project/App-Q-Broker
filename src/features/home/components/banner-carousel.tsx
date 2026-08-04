// BannerCarousel - Carousel/Slider dùng API banner thật từ backend.
// Thay thế mock data bằng useActiveBanners (lib/banners).
// UI chỉ lo render, data fetching + cache do React Query layer quản lý.

import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import type { Banner, BannerPositionValue } from '@/lib/banners';
import * as React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Dimensions, Linking } from 'react-native';
import {
  Image,
  Pressable,
  ScrollView,
  View,
} from '@/components/ui';
import {

  bannerLog,

  useActiveBanners,
} from '@/lib/banners';
import { BannerImageViewer } from './banner-image-viewer';

const AUTO_SCROLL_INTERVAL_MS = 4000;
const HORIZONTAL_PADDING = 16;
const BANNER_ASPECT_RATIO = 1.75;

type BannerCarouselProps = {
  position?: BannerPositionValue;
  testID?: string;
};

/**
 * Carousel banner lấy dữ liệu từ BE, hỗ trợ:
 * - Auto-scroll mỗi 4s.
 * - Tap để mở linkUrl (deep link / browser).
 * - Tap để xem ảnh full màn hình.
 * - Empty state / error state không chặn UI Home.
 */
export function BannerCarousel({ position, testID = 'banner-carousel' }: BannerCarouselProps) {
  const { width } = Dimensions.get('window');
  const sliderWidth = width - HORIZONTAL_PADDING * 2;
  const sliderHeight = Math.round(sliderWidth / BANNER_ASPECT_RATIO);

  const query = useMemo(
    () => (position ? { position } : undefined),
    [position],
  );
  const { data, isLoading, isError } = useActiveBanners(query);

  const [activeIndex, setActiveIndex] = useState(0);
  const [previewUri, setPreviewUri] = useState<string | null>(null);
  const scrollRef = useRef<ScrollView>(null);

  // Lọc banner có effectiveStatus = true (BE đã tính sẵn). Fallback an toàn nếu BE không trả.
  const visibleBanners = useMemo(() => {
    if (!data)
      return [];
    return data.filter(banner => banner.effectiveStatus !== false);
  }, [data]);

  // Đảm bảo activeIndex luôn hợp lệ khi danh sách banner thay đổi (vd: cache invalidate).
  // Derive thay vì setState trong effect để tránh cascading renders.
  const safeActiveIndex
    = visibleBanners.length === 0
      ? 0
      : Math.min(activeIndex, visibleBanners.length - 1);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollOffset = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(scrollOffset / sliderWidth);
    setActiveIndex(currentIndex);
  };

  useEffect(() => {
    if (visibleBanners.length <= 1)
      return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % visibleBanners.length;
        scrollRef.current?.scrollTo({ x: next * sliderWidth, animated: true });
        return next;
      });
    }, AUTO_SCROLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [sliderWidth, visibleBanners.length]);

  const handleOpenLink = React.useCallback(async (banner: Banner) => {
    if (!banner.linkUrl)
      return;
    bannerLog.info('carousel', 'open link', { id: banner.id });
    try {
      const supported = await Linking.canOpenURL(banner.linkUrl);
      if (supported) {
        await Linking.openURL(banner.linkUrl);
      }
    }
    catch (error) {
      bannerLog.warn('carousel', 'open link failed', {
        message: error instanceof Error ? error.message : 'unknown',
      });
    }
  }, []);

  if (isLoading || isError) {
    return (
      <View
        testID={`${testID}-skeleton`}
        style={{ width: sliderWidth, height: sliderHeight }}
        className="overflow-hidden rounded-3xl bg-neutral-200"
      />
    );
  }

  if (visibleBanners.length === 0) {
    return null;
  }

  return (
    <View
      testID={testID}
      style={{ width: sliderWidth, height: sliderHeight }}
      className="relative overflow-hidden rounded-lg bg-white shadow-sm"
    >
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={{ width: sliderWidth }}
      >
        {visibleBanners.map(banner => (
          <Pressable
            key={banner.id}
            testID={`${testID}-item-${banner.id}`}
            style={{ width: sliderWidth }}
            className="relative h-full"
            onPress={() => handleOpenLink(banner)}
            onLongPress={() => setPreviewUri(banner.imageUrl)}
          >
            <Image
              source={{ uri: banner.imageUrl }}
              className="absolute top-0 left-0 size-full"
              contentFit="cover"
              transition={300}
            />
          </Pressable>
        ))}
      </ScrollView>

      {visibleBanners.length > 1 && (
        <View
          testID={`${testID}-dots`}
          className="absolute inset-x-0 bottom-3 flex-row items-center justify-center gap-1.5"
        >
          {visibleBanners.map((banner, index) => (
            <View
              key={banner.id}
              testID={`${testID}-dot-${index}`}
              className={`h-1.5 rounded-full ${
                index === safeActiveIndex
                  ? 'w-3.5 bg-blue-500'
                  : 'w-1.5 bg-neutral-400/70'
              }`}
            />
          ))}
        </View>
      )}

      <BannerImageViewer
        visible={previewUri !== null}
        imageUri={previewUri}
        onClose={() => setPreviewUri(null)}
      />
    </View>
  );
}
