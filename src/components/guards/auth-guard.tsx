import { Redirect, Slot } from 'expo-router';
import * as React from 'react';

import { authStore } from '@/lib/auth/store';

type AuthGuardProps = {
  protectedRoute: boolean;
  children?: React.ReactNode;
};

export function AuthGuard({ protectedRoute, children }: AuthGuardProps) {
  const isHydrated = authStore.use.isHydrated();
  const isAuthenticated = authStore.use.isAuthenticated();

  if (!isHydrated)
    return null;
  if (protectedRoute && !isAuthenticated)
    return <Redirect href="/(auth)/welcome" />;
  if (!protectedRoute && isAuthenticated)
    return <Redirect href="/(app)" />;
  return children ?? <Slot />;
}
