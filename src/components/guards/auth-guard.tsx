import { Redirect, Slot } from 'expo-router';
import * as React from 'react';

import { authLog } from '@/lib/auth';
import { authStore } from '@/lib/auth/store';

type AuthGuardProps = {
  protectedRoute: boolean;
  children?: React.ReactNode;
};

export function AuthGuard({ protectedRoute, children }: AuthGuardProps) {
  const isHydrated = authStore.use.isHydrated();
  const isAuthenticated = authStore.use.isAuthenticated();

  React.useEffect(() => {
    authLog.debug('guard', 'evaluate', {
      protectedRoute,
      isHydrated,
      isAuthenticated,
    });
  }, [protectedRoute, isHydrated, isAuthenticated]);

  if (!isHydrated) {
    authLog.debug('guard', 'waiting hydration');
    return null;
  }
  if (protectedRoute && !isAuthenticated) {
    authLog.info('guard', 'redirect → /(auth)/welcome (not authenticated)');
    return <Redirect href="/(auth)/welcome" />;
  }
  if (!protectedRoute && isAuthenticated) {
    authLog.info('guard', 'redirect → /(app) (already authenticated)');
    return <Redirect href="/(app)" />;
  }
  return children ?? <Slot />;
}
