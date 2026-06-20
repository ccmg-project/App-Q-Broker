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
    primary: colors.primary[500],
    background: colors.background.navy,
    text: colors.text.white,
    border: colors.gray[600],
    card: colors.gray[800],
  },
};

const LightTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary[500],
    background: colors.brand.background,
    text: colors.text.primary,
    border: colors.gray[200],
    card: colors.background.primary,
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
