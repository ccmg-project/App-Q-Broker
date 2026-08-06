import * as React from 'react';
import { ImageBackground, useWindowDimensions } from 'react-native';

import { Text, View } from '@/components/ui';

export function HeroImage({
  imageUrl,
  title,
}: {
  imageUrl?: string;
  title?: string;
}) {
  const { width } = useWindowDimensions();

  // Prefer the imageUrl from the API; fall back to a bundled image to avoid an empty flash
  // when the caller hasn't provided one (e.g. mock/test scenarios).
  const source = imageUrl
    ? { uri: imageUrl }
    : require('@/../assets/courses/course-1.jpg');

  return (
    <ImageBackground
      source={source}
      style={{ width, height: width * 0.52 }}
      resizeMode="cover"
    >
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
  );
}
