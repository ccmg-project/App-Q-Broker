/* eslint-disable antfu/top-level-function */
import * as React from 'react';

import { Text, View } from '@/components/ui';
import { Book, Essay } from '@/components/ui/icons';

type SectionHeaderIcon = 'book' | 'essay';

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  iconName?: SectionHeaderIcon;
  variant?: 'hero' | 'section';
};

export const SectionHeader = ({
  title,
  subtitle,
  iconName,
  variant = 'section',
}: SectionHeaderProps) => {
  const titleClassName = variant === 'hero'
    ? 'text-2xl font-bold text-neutral-900 dark:text-white'
    : 'text-base font-semibold text-neutral-900 dark:text-white';
  const subtitleClassName = variant === 'hero'
    ? 'mt-1 text-sm/5 text-neutral-500 dark:text-neutral-300'
    : 'mt-0.5 text-xs/5 text-neutral-500 dark:text-neutral-400';
  const HeaderIcon = iconName === 'essay'
    ? Essay
    : Book;

  return (
    <View className="flex-row items-start gap-3">
      {iconName && (
        <View className="size-11 items-center justify-center rounded-2xl bg-[#dce9f5] dark:bg-neutral-800">
          <HeaderIcon color="#2E3C4B" width={22} height={22} />
        </View>
      )}

      <View className="flex-1">
        <Text className={titleClassName}>
          {title}
        </Text>
        {subtitle && (
          <Text className={subtitleClassName}>
            {subtitle}
          </Text>
        )}
      </View>
    </View>
  );
};
