import * as React from 'react';

import { Text, View } from '@/components/ui';

export function PoweredByFooter({ className = 'mt-8 items-center pb-2' }: { className?: string }) {
  return (
    <View className={className}>
      <Text className="tracking-widest text-neutral-400 uppercase" style={{ fontSize: 9 }}>
        Powered by
        {' '}
        <Text className="font-bold text-neutral-500" style={{ fontSize: 9 }}>AUTOMATIONLAND.VN</Text>
      </Text>
    </View>
  );
}
