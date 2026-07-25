import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import type { Banner } from '@/redux/banner/banner-type';
import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Dimensions, ScrollView } from 'react-native';
import { Image, Pressable, View } from '@/components/ui';
import { getActiveBannersApi } from '@/redux/banner/banner-api';
import { BannerImageViewer } from './banner-image-viewer';

const { width } = Dimensions.get('window');
const SLIDER_WIDTH = width - 32;
const BANNER_ASPECT_RATIO = 2.0;
const SLIDER_HEIGHT = Math.round(SLIDER_WIDTH / BANNER_ASPECT_RATIO);

export function SliderCanvas() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewUri, setPreviewUri] = useState<string | null>(null);

  const scrollRef = useRef<ScrollView>(null);
  const indexRef = useRef(0);

  // Gọi API lấy dữ liệu banner khi component mount
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const data = await getActiveBannersApi('HOME');
        setBanners(data);
      }
      catch (error) {
        console.error('Lỗi khi tải slider banners:', error);
      }
      finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollOffset = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(scrollOffset / SLIDER_WIDTH);
    indexRef.current = currentIndex;
    setActiveIndex(currentIndex);
  };

  // Auto scroll effect
  useEffect(() => {
    if (banners.length === 0)
      return;

    const timer = setInterval(() => {
      const next = (indexRef.current + 1) % banners.length;
      indexRef.current = next;
      setActiveIndex(next);
      scrollRef.current?.scrollTo({ x: next * SLIDER_WIDTH, animated: true });
    }, 3000);

    return () => clearInterval(timer);
  }, [banners.length]);

  if (loading) {
    return (
      <View
        style={{ width: SLIDER_WIDTH, height: SLIDER_HEIGHT }}
        className="items-center justify-center rounded-3xl bg-white shadow-sm"
      >
        <ActivityIndicator size="small" />
      </View>
    );
  }

  if (banners.length === 0) {
    return null;
  }

  return (
    <View
      style={{ width: SLIDER_WIDTH, height: SLIDER_HEIGHT }}
      className="relative overflow-hidden rounded-3xl bg-white shadow-sm"
    >
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={{ width: SLIDER_WIDTH }}
      >
        {banners.map(banner => (
          <Pressable
            key={banner._id}
            style={{ width: SLIDER_WIDTH }}
            className="relative h-full"
            onPress={() => setPreviewUri(banner.imageUrl)}
          >
            <Image
              source={banner.imageUrl}
              className="absolute top-0 left-0 size-full"
              contentFit="cover"
              transition={300}
            />
          </Pressable>
        ))}
      </ScrollView>

      <View className="absolute inset-x-0 bottom-3 flex-row items-center justify-center gap-1.5">
        {banners.map((_, index) => (
          <View
            key={index}
            className={`h-1.5 rounded-full ${
              index === activeIndex
                ? 'w-3.5 bg-blue-500'
                : 'w-1.5 bg-neutral-400/70'
            }`}
          />
        ))}
      </View>

      <BannerImageViewer
        visible={previewUri !== null}
        imageUri={previewUri}
        onClose={() => setPreviewUri(null)}
      />
    </View>
  );
}
