import * as React from 'react';

import { Text, View } from '@/components/ui';

export function ChapterHeader({ badge, title }: { badge: string; title: string }) {
  return (
    <View className="mx-4 mb-2 flex-row items-center gap-3 rounded-2xl bg-[#ebf0f4] p-3 dark:bg-blue-950">
      <View className="size-8 items-center justify-center rounded-lg bg-[#2F5D8A]">
        <Text className="text-xs font-bold text-white">{badge}</Text>
      </View>
      <Text className="flex-1 text-xs font-bold" style={{ lineHeight: 16 }}>
        {title}
      </Text>
    </View>
  );
}
