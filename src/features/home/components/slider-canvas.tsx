import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { Dimensions, ScrollView } from 'react-native';
import { Image, Pressable, View } from '@/components/ui';
import { BannerImageViewer } from './banner-image-viewer';

const { width } = Dimensions.get('window');
const SLIDER_WIDTH = width - 32;
const BANNER_ASPECT_RATIO = 2.0;
const SLIDER_HEIGHT = Math.round(SLIDER_WIDTH / BANNER_ASPECT_RATIO);

const slides = [
  {
    id: '1',
    title: 'THI CÔNG',
    subtitle: 'NHÀ PHỐ, BIỆT THỰ,\nNHÀ VĂN PHÒNG',
    bg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600',
  },
  {
    id: '2',
    title: 'THIẾT KẾ',
    subtitle: 'NỘI THẤT SANG TRỌNG,\nHUÂN HOÀN HẢO',
    bg: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600',
  },
  {
    id: '3',
    title: 'XÂY DỰNG',
    subtitle: 'CHẤT LƯỢNG BỀN VỮNG,\nTẬN TÂM TRỌN GÓI',
    bg: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600',
  },
  {
    id: '4',
    title: 'SỬA CHỮA',
    subtitle: 'CẢI TẠO NHANH CHÓNG,\nTỐI ƯU CHI PHÍ',
    bg: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=600',
  },
  {
    id: '5',
    title: 'TƯ VẤN',
    subtitle: 'PHONG THỦY KIẾN TRÚC,\nHOÀN TOÀN MIỄN PHÍ',
    bg: 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?w=600',
  },
  {
    id: '6',
    title: 'QUẢN LÝ',
    subtitle: 'GIÁM SÁT TIẾN ĐỘ,\nMINH BẠCH VẬT TƯ',
    bg: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600',
  },
];

export function SliderCanvas() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewUri, setPreviewUri] = useState<string | null>(null);
  const scrollRef = useRef<ScrollView>(null);
  const indexRef = useRef(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollOffset = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(scrollOffset / SLIDER_WIDTH);
    indexRef.current = currentIndex;
    setActiveIndex(currentIndex);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const next = (indexRef.current + 1) % slides.length;
      indexRef.current = next;
      setActiveIndex(next);
      scrollRef.current?.scrollTo({ x: next * SLIDER_WIDTH, animated: true });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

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
        {slides.map(slide => (
          <Pressable
            key={slide.id}
            style={{ width: SLIDER_WIDTH }}
            className="relative h-full"
            onPress={() => setPreviewUri(slide.bg)}
          >
            <Image
              source={slide.bg}
              className="absolute top-0 left-0 size-full"
              contentFit="cover"
              transition={300}
            />
          </Pressable>
        ))}
      </ScrollView>

      <View className="absolute inset-x-0 bottom-3 flex-row items-center justify-center gap-1.5">
        {slides.map((_, index) => (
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
