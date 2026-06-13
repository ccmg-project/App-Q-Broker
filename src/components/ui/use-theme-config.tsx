import type { Theme } from '@react-navigation/native';
import {
  DarkTheme as _DarkTheme,
  DefaultTheme,
} from '@react-navigation/native';
import * as React from 'react';
import { useUniwind } from 'uniwind';

import colors from '@/components/ui/colors';

const DarkTheme: Theme = {
  ..._DarkTheme,
  colors: {
    ..._DarkTheme.colors,
    primary: colors.primary[200],
    background: colors.darkBackground,
    text: colors.charcoal[100],
    border: colors.charcoal[500],
    card: colors.charcoal[850],
  },
};

const LightTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary[900],
    background: colors.lightBackground,
  },
};

export function useThemeConfig() {
  const { theme } = useUniwind();
  const memoizedTheme = React.useMemo(
    () => (theme === 'dark' ? DarkTheme : LightTheme),
    [theme],
  );

  return memoizedTheme;
}
