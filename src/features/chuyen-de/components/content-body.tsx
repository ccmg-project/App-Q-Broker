import type { ContentItem } from '../types';

import * as React from 'react';

import { Text, View } from '@/components/ui';

export function ContentBody({ items }: { items: ContentItem[] }) {
  return (
    <View className="px-4 pt-2 pb-4">
      {items.map((item, idx) =>
        item.type === 'bullet'
          ? (
              <View key={idx} className="mb-2 flex-row">
                <Text className="mr-2 text-sm text-neutral-700 dark:text-neutral-300">•</Text>
                <Text className="flex-1 text-sm/5 text-neutral-700 dark:text-neutral-300">{item.text}</Text>
              </View>
            )
          : (
              <Text key={idx} className="text-sm/5 text-neutral-700 dark:text-neutral-300">{item.text}</Text>
            ),
      )}
    </View>
  );
}
