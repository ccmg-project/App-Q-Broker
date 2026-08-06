import type { MenuItem } from '../types';

import * as React from 'react';
import { Pressable, Text, View } from '@/components/ui';

import { ArrowRight } from '@/components/ui/icons';

export function MenuCard({ icon, iconBg, title, subtitle, onPress }: MenuItem) {
  return (
    <Pressable
      onPress={onPress}
      className="mx-4 mb-3 flex-row items-center rounded-2xl bg-white p-4 shadow-sm dark:bg-neutral-800"
    >
      <View
        className="mr-4 size-12 items-center justify-center rounded-xl"
        style={{ backgroundColor: iconBg }}
      >
        {icon}
      </View>
      <View className="flex-1">
        <Text className="font-bold text-neutral-800 dark:text-white">{title}</Text>
        <Text className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
          {subtitle}
        </Text>
      </View>
      <ArrowRight color="#9CA3AF" />
    </Pressable>
  );
}
