import * as React from 'react';
import { Text, View } from '@/components/ui';

type NotificationBannerProps = {
  onPress?: () => void;
};

export function NotificationBanner({ onPress }: NotificationBannerProps) {
  return (
    <View className="mb-3 flex-row items-center rounded-2xl border border-[#FFE0B2] bg-[#FFF2E0] px-4 py-3">
      <View className="mr-2">
        <Text className="text-base">🔔</Text>
      </View>

      <View className="flex-1 flex-row flex-wrap items-center">
        <Text className="text-xs font-medium text-[#5D4037] dark:text-[#5D4037]">
          ☕ Ủng hộ phát triển ứng dụng
          {' '}
          <Text
            className="text-xs font-bold text-[#2F80ED] underline dark:text-[#2F80ED]"
            onPress={onPress}
          >
            Ủng hộ ngay
          </Text>
          {' '}
        </Text>
      </View>
    </View>
  );
}
