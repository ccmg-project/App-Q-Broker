/* eslint-disable antfu/top-level-function */
import * as React from 'react';

import { Text, View } from '@/components/ui';
import { Essay } from '@/components/ui/icons';

type EmptyStateProps = {
  title: string;
  description?: string;
};

export const EmptyState = ({
  title,
  description,
}: EmptyStateProps) => {
  return (
    <View className="min-h-[280px] items-center justify-center px-8">
      <View className="mb-4 size-14 items-center justify-center rounded-2xl bg-[#dce9f5] dark:bg-neutral-800">
        <Essay color="#4a6a8a" width={26} height={26} />
      </View>
      <Text className="text-center text-base font-semibold text-neutral-900 dark:text-white">
        {title}
      </Text>
      {description && (
        <Text className="mt-2 text-center text-sm/5 text-neutral-500 dark:text-neutral-400">
          {description}
        </Text>
      )}
    </View>
  );
};
