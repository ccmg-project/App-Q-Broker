import type { OptionType } from '@/components/ui';
import type { Language } from '@/lib/i18n/resources';
import * as React from 'react';
import { useColorScheme } from 'react-native'; // Add this hook
import { Options, useModal } from '@/components/ui';
import { Globe } from '@/components/ui/icons/globe';
import { translate, useSelectedLanguage } from '@/lib/i18n';

import { SettingsItem } from './settings-item';

export function LanguageItem() {
  const { language, setLanguage } = useSelectedLanguage();
  const modal = useModal();
  const isDark = useColorScheme() === 'dark'; // Check if system/app is in dark mode

  const onSelect = React.useCallback(
    (option: OptionType) => {
      setLanguage(option.value as Language);
      modal.dismiss();
    },
    [setLanguage, modal],
  );

  const langs = React.useMemo(
    () => [
      { label: translate('settings.english'), value: 'en' },
      { label: translate('settings.vietnamese'), value: 'vi' },
    ],
    [],
  );

  const selectedLanguage = React.useMemo(
    () => langs.find(lang => lang.value === language),
    [language, langs],
  );

  return (
    <>
      <SettingsItem
        text="settings.language"
        value={selectedLanguage?.label}
        icon={(
          <Globe
            width={20}
            height={20}
            color={isDark ? '#D4D4D4' : '#334155'}
          />
        )}
        onPress={modal.present}
      />
      <Options
        ref={modal.ref}
        options={langs}
        onSelect={onSelect}
        value={selectedLanguage?.value}
      />
    </>
  );
}
