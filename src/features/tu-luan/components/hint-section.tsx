import * as React from 'react';
import { View } from 'react-native';

import { Text } from '@/components/ui';

type HintSectionProps = {
  hints: string[];
};

export function HintSection({ hints }: HintSectionProps) {
  if (hints.length === 0)
    return null;

  return (
    <View className="overflow-hidden rounded-2xl bg-[#fff] shadow-sm dark:bg-neutral-800">

      <View className="px-5 pt-4 pb-5">
        {/* Header */}
        <View className="mb-4 flex-row items-center gap-2">
          <View className="size-8 items-center justify-center rounded-xl">
            <Text className="text-base leading-none">💡</Text>
          </View>
          <Text className="text-sm font-semibold text-neutral-800 dark:text-white">
            Gợi ý
          </Text>
        </View>

        {/* Divider */}
        <View className="mb-4 h-px dark:bg-neutral-700" />

        {/* Hint items */}
        {hints.map((hint, index) => (
          <View
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            className={`flex-row items-start ${index < hints.length - 1 ? 'mb-4' : ''}`}
          >
            {/* Numbered badge */}
            <View className="mt-0.5 mr-3 size-5 shrink-0 items-center justify-center rounded-full">
              <Text className="text-[10px] font-bold text-[#92400e]">{index + 1}</Text>
            </View>
            <Text className="flex-1 text-sm leading-[22px] text-neutral-600 dark:text-neutral-300">
              {hint}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
