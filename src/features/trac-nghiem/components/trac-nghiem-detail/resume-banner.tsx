import * as React from 'react';

import { Text, View } from '@/components/ui';

/**
 * Banner thông báo có bài thi đang làm dở, gợi ý người dùng tiếp tục.
 */
export function ResumeBanner() {
  return (
    <View className="mx-4 mt-4 flex-row items-start gap-3 rounded-2xl border border-[#f5c97a] bg-[#fff7e6] p-4 dark:border-[#6b5320] dark:bg-[#2b2417]">
      <View className="size-9 items-center justify-center rounded-full bg-[#fde7b8] dark:bg-[#4a3c1c]">
        <Text className="text-base">⚠️</Text>
      </View>
      <View className="flex-1">
        <Text className="mb-1 text-sm font-bold tracking-wide text-[#d98a1f] uppercase">
          Tiếp tục làm bài?
        </Text>
        <Text className="text-sm/6 text-[#9a6a1e] dark:text-[#d6b98a]">
          Hệ thống tìm thấy bài thi đang làm dở của bạn. Bạn có muốn tiếp tục từ vị trí đã làm không?
        </Text>
      </View>
    </View>
  );
}
