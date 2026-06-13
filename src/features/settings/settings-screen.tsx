import Env from 'env';

import {
  FocusAwareStatusBar,
  ScrollView,
  Text,
  View,
} from '@/components/ui';
import { translate } from '@/lib/i18n';
import { LanguageItem } from './components/language-item';
import { SettingsContainer } from './components/settings-container';
import { SettingsItem } from './components/settings-item';
import { ThemeItem } from './components/theme-item';

export function SettingsScreen() {
  return (
    <>
      <View className="flex-1">
        <FocusAwareStatusBar />

        <ScrollView>
          <View className="flex-1 px-4 pt-16">
            <Text className="text-xl font-bold">
              {translate('settings.title')}
            </Text>
            <SettingsContainer title="settings.generale">
              <LanguageItem />
              <ThemeItem />
            </SettingsContainer>

            <SettingsContainer title="settings.about">
              <SettingsItem
                text="settings.version"
                value={Env.EXPO_PUBLIC_VERSION}
              />
            </SettingsContainer>

            <View className="my-8">
              <SettingsContainer>
                <SettingsItem text="settings.logout" />
              </SettingsContainer>
            </View>
          </View>
        </ScrollView>
      </View>
    </>
  );
}
