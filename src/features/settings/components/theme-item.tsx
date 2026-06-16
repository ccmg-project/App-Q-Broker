import type { OptionType } from '@/components/ui';

import type { ColorSchemeType } from '@/lib/hooks/use-selected-theme';
import * as React from 'react';
import { useColorScheme } from 'react-native'; // Add this hook
import { Options, useModal } from '@/components/ui';
import { Moon } from '@/components/ui/icons/moon';
import { useSelectedTheme } from '@/lib/hooks/use-selected-theme';
import { translate } from '@/lib/i18n';
import { SettingsItem } from './settings-item';

export function ThemeItem() {
  const { selectedTheme, setSelectedTheme } = useSelectedTheme();
  const modal = useModal();
  const isDark = useColorScheme() === 'dark'; // Check if system/app is in dark mode

  const onSelect = React.useCallback(
    (option: OptionType) => {
      setSelectedTheme(option.value as ColorSchemeType);
      modal.dismiss();
    },
    [setSelectedTheme, modal],
  );

  const themes = React.useMemo(
    () => [
      { label: `${translate('settings.theme.dark')}`, value: 'dark' },
      { label: `${translate('settings.theme.light')}`, value: 'light' },
      { label: `${translate('settings.theme.system')}`, value: 'system' },
    ],
    [],
  );

  const theme = React.useMemo(
    () => themes.find(t => t.value === selectedTheme),
    [selectedTheme, themes],
  );

  return (
    <>
      <SettingsItem
        text="settings.theme.title"
        value={theme?.label}
        icon={(
          <Moon
            width={20}
            height={20}
            color={isDark ? '#D4D4D4' : '#334155'} // Explicitly pass slate-700 or neutral-300 hex colors
          />
        )}
        onPress={modal.present}
      />
      <Options
        ref={modal.ref}
        options={themes}
        onSelect={onSelect}
        value={theme?.value}
      />
    </>
  );
}
