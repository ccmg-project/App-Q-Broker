import type { TxKeyPath } from '@/lib/i18n';

import * as React from 'react';
import { Text, View } from '@/components/ui';

type Props = {
  children: React.ReactNode;
  title?: TxKeyPath;
};

export function SettingsContainer({ children, title }: Props) {
  return (
    <>
      {title && (
        <Text
          className="pt-4 pb-2 text-sm font-medium tracking-wider text-neutral-500 uppercase dark:text-neutral-400"
          tx={title}
        />
      )}
      <View className="overflow-hidden rounded-[24px] border border-neutral-200/80 bg-white dark:border-neutral-800 dark:bg-neutral-900/50">
        {children}
      </View>
    </>
  );
}
