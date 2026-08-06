import * as React from 'react';
import { ImageBackground, useWindowDimensions } from 'react-native';

import { Text, View } from '@/components/ui';

export function HeroCard({
  imageUrl,
  title,
}: {
  imageUrl?: string;
  title?: string;
}) {
  const { width } = useWindowDimensions();
  const cardWidth = width - 32;

  // Ưu tiên imageUrl từ API; fallback ảnh bundle đã có sẵn để tránh flash trống
  // khi caller chưa truyền (vd: mock/test).
  const source = imageUrl
    ? { uri: imageUrl }
    : require('@/../assets/courses/course-1.jpg');

  return (
    <View className="mx-4 mt-4 overflow-hidden rounded-2xl">
      <ImageBackground
        source={source}
        style={{ width: cardWidth, height: cardWidth * 0.52 }}
        resizeMode="cover"
      >
        {/* GRESA badge */}
        <View className="absolute top-3 left-3 rounded-sm bg-black/50 px-2 py-0.5">
          <Text className="text-xs font-bold tracking-wider text-white">GRESA</Text>
        </View>

        {/* Tiêu đề chuyên đề */}
        {title
          ? (
              <View className="absolute inset-x-0 bottom-0 px-4 pb-4">
                <Text className="font-bold text-white" style={{ fontSize: 16, lineHeight: 22 }}>
                  {title}
                </Text>
              </View>
            )
          : null}
      </ImageBackground>
    </View>
  );
}
