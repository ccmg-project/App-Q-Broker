import type { ContentBlock } from '@/lib/topics';

import * as React from 'react';

import { Image, Text, View } from '@/components/ui';

export function ContentBlocks({ items }: { items: ContentBlock[] }) {
  return (
    <View className="px-4 pt-2 pb-4">
      {items.map((item, idx) => {
        switch (item.type) {
          case 'paragraph':
            return (
              <Text
                key={idx}
                className="mb-2 text-sm/6 text-neutral-700 dark:text-neutral-300"
              >
                {item.text}
              </Text>
            );
          case 'note':
            return (
              <View
                key={idx}
                className="mb-3 rounded-lg border border-amber-200 bg-amber-50 p-3 dark:border-amber-800 dark:bg-amber-950"
              >
                <Text className="text-sm/5 text-amber-800 italic dark:text-amber-200">
                  {item.text}
                </Text>
              </View>
            );
          case 'list':
            return (
              <View key={idx} className="mb-3">
                {item.items.map((line, i) => (
                  <View key={i} className="mb-2 flex-row">
                    <Text className="mr-2 text-sm text-neutral-700 dark:text-neutral-300">•</Text>
                    <Text className="flex-1 text-sm/5 text-neutral-700 dark:text-neutral-300">{line}</Text>
                  </View>
                ))}
              </View>
            );
          case 'ordered-list':
            return (
              <View key={idx} className="mb-3">
                {item.items.map((line, i) => (
                  <View key={i} className="mb-2 flex-row">
                    <Text className="mr-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                      {(item.startIndex !== undefined ? item.startIndex + i : i + 1)}
                      .
                    </Text>
                    <Text className="flex-1 text-sm/5 text-neutral-700 dark:text-neutral-300">{line}</Text>
                  </View>
                ))}
              </View>
            );
          case 'alpha-list':
            return (
              <View key={idx} className="mb-3">
                {item.items.map((line, i) => {
                  const letter = String.fromCharCode(
                    (item.startAlpha?.charCodeAt(0) ?? 'a'.charCodeAt(0)) + i,
                  );
                  return (
                    <View key={i} className="mb-2 flex-row">
                      <Text className="mr-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                        {letter}
                        )
                      </Text>
                      <Text className="flex-1 text-sm/5 text-neutral-700 dark:text-neutral-300">{line}</Text>
                    </View>
                  );
                })}
              </View>
            );
          case 'image':
            return (
              <View key={idx} className="mb-3">
                {item.caption
                  ? (
                      <Text className="mb-1 text-xs text-neutral-500 italic">{item.caption}</Text>
                    )
                  : null}
                <Image
                  source={{ uri: item.url }}
                  className="h-40 w-full rounded-lg"
                  contentFit="cover"
                />
              </View>
            );
          default:
            return null;
        }
      })}
    </View>
  );
}
