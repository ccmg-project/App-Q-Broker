import * as React from 'react';

import { Text, View } from '@/components/ui';

export function ChapterHeader({ badge, title }: { badge: string; title: string }) {
  return (
    <View className="mx-4 mb-2 flex-row items-center gap-3 rounded-xl bg-blue-50 p-3 dark:bg-blue-950">
      <View className="size-8 items-center justify-center rounded-lg bg-blue-700">
        <Text className="text-xs font-bold text-white">{badge}</Text>
      </View>
      <Text className="flex-1 text-xs font-bold text-blue-900 dark:text-blue-100" style={{ lineHeight: 16 }}>
        {title}
      </Text>
    </View>
  );
}
