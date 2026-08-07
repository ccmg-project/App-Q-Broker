import * as React from 'react';

import { Image, View } from '@/components/ui';

type ExamBannerProps = {
  uri: string;
};

export function ExamBanner({ uri }: ExamBannerProps) {
  return (
    <View className="mx-4 mt-4 overflow-hidden rounded-2xl">
      <Image
        source={{ uri }}
        style={{ width: '100%', aspectRatio: 16 / 9 }}
        contentFit="cover"
      />
    </View>
  );
}
