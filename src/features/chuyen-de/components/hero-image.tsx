import * as React from 'react';
import { ImageBackground, useWindowDimensions } from 'react-native';

import { Text, View } from '@/components/ui';

export function HeroImage() {
  const { width } = useWindowDimensions();

  return (
    <ImageBackground
      source={require('@/../assets/courses/course-1.jpg')}
      style={{ width, height: width * 0.52 }}
      resizeMode="cover"
    >
      <View className="absolute inset-x-0 bottom-0 px-4 pb-4">
        <Text className="font-bold text-white" style={{ fontSize: 16, lineHeight: 22 }}>
          Chuyên đề 1: Các quy định pháp luật về kinh doanh bất động sản
        </Text>
      </View>
    </ImageBackground>
  );
}
