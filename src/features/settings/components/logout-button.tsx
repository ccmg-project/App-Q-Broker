import * as React from 'react';

import { ActivityIndicator, Pressable, Text } from '@/components/ui';
import { translate } from '@/lib/i18n';

type LogoutButtonProps = {
  loading: boolean;
  onPress: () => void;
};

export function LogoutButton({ loading, onPress }: LogoutButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      className="mt-6 items-center rounded-2xl border border-red-200 bg-white p-4 dark:border-red-900 dark:bg-neutral-900"
      accessibilityRole="button"
      accessibilityLabel={translate('settings.logout')}
    >
      {loading
        ? <ActivityIndicator color="#DC2626" />
        : <Text className="text-base font-semibold text-red-600 dark:text-red-400">{translate('settings.logout')}</Text>}
    </Pressable>
  );
}
