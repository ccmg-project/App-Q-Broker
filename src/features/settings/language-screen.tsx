import type { Language } from '@/lib/i18n/resources';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import * as React from 'react';
import { ScrollView, useColorScheme } from 'react-native';
import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';
import { ArrowRight, Check } from '@/components/ui/icons';
// Import your app's core localization mechanics
import { translate, useSelectedLanguage } from '@/lib/i18n';

import { SettingsContainer } from './components/settings-container';
import { SettingsItem } from './components/settings-item';

export function LanguageScreen() {
  const isDark = useColorScheme() === 'dark';

  // Connect your real global language hook
  const { language, setLanguage } = useSelectedLanguage();

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang); // Changes the app language instantly!
  };

  return (
    <View className="flex-1 bg-slate-50 dark:bg-neutral-950">
      <FocusAwareStatusBar />

      {/* Header View */}
      <View className="flex-row items-center justify-between border-b border-neutral-100 bg-white px-4 pt-12 pb-3 dark:border-neutral-800 dark:bg-neutral-900">
        <Pressable
          onPress={() => router.back()}
          className="p-2"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <View className="rotate-180">
            <ArrowRight
              width={22}
              height={22}
              color={isDark ? '#FFFFFF' : '#000000'}
            />
          </View>
        </Pressable>

        {/* Dynamic header translation */}
        <Text className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
          {translate('settings.language')}
        </Text>

        {/* Layout balancer */}
        <View className="w-10" />
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 20,
          paddingBottom: 120,
        }}
        showsVerticalScrollIndicator={false}
      >
        <SettingsContainer>
          {/* Tiếng Việt */}
          <View className="flex-row items-center justify-between pr-4">
            <SettingsItem
              text="settings.vietnamese"
              onPress={() => handleLanguageChange('vi')}
              icon={(
                <Image
                  source={{ uri: 'https://flagcdn.com/w160/vn.png' }}
                  placeholder={null}
                  style={{ width: 40, height: 40, borderRadius: 20 }}
                  className="size-10 rounded-full"
                  contentFit="cover"
                />
              )}
              showArrow={false}
            />
            {language === 'vi' && (
              <Check width={20} height={20} color="#0284c7" />
            )}
          </View>
        </SettingsContainer>
        <SettingsContainer>
          {/* English */}
          <View className="flex-row items-center justify-between pr-4">
            <SettingsItem
              text="settings.english"
              onPress={() => handleLanguageChange('en')}
              icon={(
                <Image
                  source={{ uri: 'https://flagcdn.com/w160/us.png' }}
                  placeholder={null}
                  style={{ width: 40, height: 40, borderRadius: 20 }}
                  className="size-10 rounded-full"
                  contentFit="cover"
                />
              )}
              showArrow={false}
            />
            {language === 'en' && (
              <Check width={20} height={20} color="#0284c7" />
            )}
          </View>
        </SettingsContainer>
      </ScrollView>
    </View>
  );
}
