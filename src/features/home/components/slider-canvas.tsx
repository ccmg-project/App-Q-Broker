import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import * as React from 'react';
import { useState } from 'react';
import { Dimensions, ScrollView } from 'react-native';
import { Image, Text, View } from '@/components/ui'; // 1. Imported your custom Image component here

const { width } = Dimensions.get('window');
const SLIDER_WIDTH = width - 32;

export function SliderCanvas() {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [
    { id: '1', title: 'THI CÔNG', subtitle: 'NHÀ PHỐ, BIỆT THỰ,\nNHÀ VĂN PHÒNG', bg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600' },
    { id: '2', title: 'THIẾT KẾ', subtitle: 'NỘI THẤT SANG TRỌNG,\nHUÂN HOÀN HẢO', bg: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600' },
    { id: '3', title: 'XÂY DỰNG', subtitle: 'CHẤT LƯỢNG BỀN VỮNG,\nTẬN TÂM TRỌN GÓI', bg: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600' },
    { id: '4', title: 'SỬA CHỮA', subtitle: 'CẢI TẠO NHANH CHÓNG,\nTỐI ƯU CHI PHÍ', bg: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=600' },
    { id: '5', title: 'TƯ VẤN', subtitle: 'PHONG THỦY KIẾN TRÚC,\nHOÀN TOÀN MIỄN PHÍ', bg: 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?w=600' },
    { id: '6', title: 'QUẢN LÝ', subtitle: 'GIÁM SÁT TIẾN ĐỘ,\nMINH BẠCH VẬT TƯ', bg: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600' },
  ];

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollOffset = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(scrollOffset / SLIDER_WIDTH);
    setActiveIndex(currentIndex);
  };

  return (
    <View style={{ width: SLIDER_WIDTH }} className="relative h-44 overflow-hidden rounded-3xl bg-white shadow-sm">

      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={{ width: SLIDER_WIDTH }}
      >
        {slides.map(slide => (
          <View key={slide.id} style={{ width: SLIDER_WIDTH }} className="relative h-full">

            <Image
              source={slide.bg}
              className="absolute top-0 left-0 size-full"
              contentFit="cover"
              transition={300}
            />

            <View className="absolute inset-0 justify-center bg-white/60 pl-6">
              <View className="mb-1 self-start rounded-sm border border-[#D4AF37] bg-white px-2 py-0.5">
                <Text className="text-[9px] font-black tracking-wider text-neutral-800">PHUTINCONS</Text>
              </View>
              <Text className="text-xl font-extrabold tracking-wide text-[#3E2723]">{slide.title}</Text>
              <Text className="mt-0.5 text-sm/4 font-bold text-[#3E2723]">{slide.subtitle}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View className="absolute inset-x-0 bottom-3 flex-row items-center justify-center gap-1.5">
        {slides.map((_, index) => (
          <View
            key={index}
            className={`h-1.5 rounded-full ${
              index === activeIndex ? 'w-3.5 bg-blue-500' : 'w-1.5 bg-neutral-400/70'
            }`}
          />
        ))}
      </View>

    </View>
  );
}
