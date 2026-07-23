import Env from 'env';
import { useRouter } from 'expo-router';
import * as React from 'react';
import { useColorScheme } from 'react-native';
import { FocusAwareStatusBar, ScrollView, View } from '@/components/ui';
import { ClipboardCheck, Headphone } from '@/components/ui/icons';
import { Essay } from '@/components/ui/icons/essay';
import { Globe } from '@/components/ui/icons/globe';
import { Info } from '@/components/ui/icons/info';
import { Play } from '@/components/ui/icons/play';
import { UserPlus } from '@/components/ui/icons/user-plus';
import { useMe } from '@/lib/auth/hooks';
import { authStore } from '@/lib/auth/store';
import { translate } from '@/lib/i18n';
import { Avatar } from './components/avatar';
import { SettingsContainer } from './components/settings-container';
import { SettingsItem } from './components/settings-item';

function RenderIcon({
  IconComponent,
  isDark,
}: {
  IconComponent: React.ComponentType<any>;
  isDark: boolean;
}) {
  return (
    <IconComponent
      width={20}
      height={20}
      color={isDark ? '#D4D4D4' : '#334155'}
    />
  );
}

export function SettingsScreen() {
  const isDark = useColorScheme() === 'dark';
  const router = useRouter();
  const user = authStore.use.user();
  const refreshUser = useMe();

  React.useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />
      <ScrollView>
        <View className="flex-1 px-4 py-12">
          <Avatar
            name={user?.name ?? translate('settings.guest')}
            userId={user?.id}
            src={user?.avatar ?? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
          />

          {/* Ngon ngu va Chu de */}
          <SettingsContainer>
            <SettingsItem
              text="settings.language" // update key if needed
              showArrow={true}
              onPress={() => router.push('/settings/language')}
              icon={<RenderIcon IconComponent={Globe} isDark={isDark} />} // Swap with a language icon if you have one
            />
          </SettingsContainer>

          {/* <SettingsContainer>
            <ThemeItem />
          </SettingsContainer> */}
          {/* Dieu khoan dich vu */}

          <SettingsContainer>
            <SettingsItem
              text="settings.terms"
              showArrow={true}
              onPress={() => router.push('/settings/terms')}
              icon={<RenderIcon IconComponent={Essay} isDark={isDark} />}
            />
          </SettingsContainer>

          <SettingsContainer>
            <SettingsItem
              text="settings.customer.support"
              showArrow={true}
              onPress={() => router.push('/settings/support')}
              icon={<RenderIcon IconComponent={Headphone} isDark={isDark} />}
            />
          </SettingsContainer>

          <SettingsContainer>
            <SettingsItem
              text="settings.customer.invite"
              showArrow={true}
              icon={<RenderIcon IconComponent={UserPlus} isDark={isDark} />}
              onPress={() => router.push('/settings/invite')}
            />
          </SettingsContainer>

          <SettingsContainer>
            <SettingsItem
              text="settings.customer.survey"
              showArrow={true}
              icon={
                <RenderIcon IconComponent={ClipboardCheck} isDark={isDark} />
              }
              onPress={() => router.push('/settings/survey')}
            />
          </SettingsContainer>

          <SettingsContainer>
            <SettingsItem
              text="settings.guide"
              icon={<RenderIcon IconComponent={Play} isDark={isDark} />}
            />
          </SettingsContainer>

          <SettingsContainer>
            <SettingsItem
              text="settings.version"
              value={Env.EXPO_PUBLIC_VERSION}
              icon={<RenderIcon IconComponent={Info} isDark={isDark} />}
            />
          </SettingsContainer>

          {/* <SettingsContainer>
            <SettingsItem text="settings.logout" />
          </SettingsContainer> */}
        </View>
      </ScrollView>
    </View>
  );
}
