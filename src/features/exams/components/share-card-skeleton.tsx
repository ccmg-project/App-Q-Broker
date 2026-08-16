import * as React from 'react';

import { View } from '@/components/ui';
import colors from '@/components/ui/colors';

type ShareCardSkeletonProps = {
  scale?: number;
  isPassed?: boolean;
};

/**
 * Skeleton cho ShareCard - hiển thị trong lúc chờ load ảnh.
 * Mirror với `ShareCardSkeleton` mini-app.
 */
export function ShareCardSkeleton({ scale = 1, isPassed = true }: ShareCardSkeletonProps) {
  const bg = isPassed ? colors.brand.blueLight : colors.brand.failedBackground;
  return (
    <View
      className="overflow-hidden rounded-3xl"
      style={{
        width: 360 * scale,
        height: 540 * scale,
        backgroundColor: bg,
        opacity: 0.6,
      }}
    />
  );
}
