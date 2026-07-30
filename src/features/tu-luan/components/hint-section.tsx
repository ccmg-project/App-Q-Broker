import * as React from 'react';
import { View } from 'react-native';

import { Text } from '@/components/ui';
import { LightBulb } from '@/components/ui/icons';

type HintSectionProps = {
  hints: string[];
};

export function HintSection({ hints }: HintSectionProps) {
  if (hints.length === 0)
    return null;

  return (
    <View className="rounded-2xl bg-[#fff] p-5 shadow-sm dark:bg-neutral-800">
      {/* Header */}
      <View className="mb-4 flex-row items-center gap-2">
        <LightBulb width={22} height={22} />
        <Text className="text-lg font-bold text-neutral-800 dark:text-white">
          Gợi ý
        </Text>
      </View>

      {/* Hint items */}
      {hints.map((hint, index) => (
        <View
          // eslint-disable-next-line react/no-array-index-key
          key={index}
          className={`flex-row items-start ${index < hints.length - 1 ? 'mb-5' : ''}`}
        >
          {/* Bullet */}
          <View className="mt-2.5 mr-3 size-1.5 shrink-0 rounded-full bg-neutral-400" />
          <Text className="flex-1 text-base/7 text-neutral-600 dark:text-neutral-300">
            {hint}
          </Text>
        </View>
      ))}
    </View>
  );
}
