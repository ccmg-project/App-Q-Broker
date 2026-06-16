import * as React from 'react';

import { Text, View } from '@/components/ui';

type PoweredByFooterProps = {
  className?: string;
};

export function PoweredByFooter({ className = 'items-center py-4' }: PoweredByFooterProps) {
  return (
    <View className={className}>
      <Text
        className="tracking-[0.2em] text-neutral-400 uppercase dark:text-neutral-500"
        style={{ fontSize: 8 }}
      >
        Powered by
        {' '}
        <Text className="font-bold text-[#9fb3cf]" style={{ fontSize: 10 }}>
          AUTOMATIONLAND.VN
        </Text>
      </Text>
    </View>
  );
}
