import * as React from 'react';
import { ImageBackground, useWindowDimensions } from 'react-native';

import { Text, View } from '@/components/ui';

export function HeroCard() {
  const { width } = useWindowDimensions();
  const cardWidth = width - 32;

  return (
    <View className="mx-4 mt-4 overflow-hidden rounded-2xl">
      <ImageBackground
        source={require('@/../assets/courses/course-1.jpg')}
        style={{ width: cardWidth, height: cardWidth * 0.52 }}
        resizeMode="cover"
      >
        {/* GRESA badge */}
        <View className="absolute top-3 left-3 rounded-sm bg-black/50 px-2 py-0.5">
          <Text className="text-xs font-bold tracking-wider text-white">GRESA</Text>
        </View>

        {/* Tiêu đề khoá học */}
        <View className="absolute inset-x-0 bottom-0 px-4 pb-4">
          <Text className="font-bold text-white" style={{ fontSize: 16, lineHeight: 22 }}>
            Chuyên đề 1: Các quy định pháp luật về kinh doanh bất động sản
          </Text>
        </View>
      </ImageBackground>
    </View>
  );
}
