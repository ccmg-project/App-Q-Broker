import { Avatar } from './components/avatar';
import Env from 'env';
import { useFocusEffect, useRouter } from 'expo-router';
import * as React from 'react';
import { useColorScheme } from 'react-native';
import { FocusAwareStatusBar, ScrollView, View } from '@/components/ui';
import { ClipboardCheck, Headphone } from '@/components/ui/icons';
import { Essay } from '@/components/ui/icons/essay';
import { Globe } from '@/components/ui/icons/globe';
import { Info } from '@/components/ui/icons/info';
import { Play } from '@/components/ui/icons/play';
import { UserCircle } from '@/components/ui/icons/user-circle';
import { UserPlus } from '@/components/ui/icons/user-plus';
import { authLog, useLogout, useMe } from '@/lib/auth';
import { authStore } from '@/lib/auth/store';
import { translate } from '@/lib/i18n';
import { LogoutButton } from './components/logout-button';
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

export function AccountScreen() {
  const isDark = useColorScheme() === 'dark';
  const router = useRouter();
  const user = authStore.use.user();
  const { refresh: refreshUser } = useMe();
  const logout = useLogout();
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);

  const handleLogout = React.useCallback(async () => {
    setIsLoggingOut(true);
    try {
      await logout.mutateAsync();
      router.replace('/(auth)/welcome');
    }
    finally {
      setIsLoggingOut(false);
    }
  }, [logout, router]);

  // Chỉ refresh user khi tab Account được focus - tránh loop vô hạn.
  useFocusEffect(
    React.useCallback(() => {
      authLog.debug('account', 'focus → refresh /v1/auth/me');
      void refreshUser();
    }, [refreshUser]),
  );

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />
      <ScrollView>
        <View className="flex-1 px-4 py-12">
          <Avatar
            name={user?.name ?? translate('account.guest')}
            userId={user?.id}
            src={user?.avatar ?? undefined}
          />

          {/* Liên kết mục thông tin cá nhân với dữ liệu user đã tải từ auth API. */}
          <SettingsContainer>
            <SettingsItem
              text="account.personal-information"
              showArrow={true}
              onPress={() => router.push('/account/profile')}
              icon={<RenderIcon IconComponent={UserCircle} isDark={isDark} />}
            />
          </SettingsContainer>

          <SettingsContainer>
            <SettingsItem
              text="account.language"
              showArrow={true}
              onPress={() => router.push('/account/language')}
              icon={<RenderIcon IconComponent={Globe} isDark={isDark} />}
            />
          </SettingsContainer>

          {/* <SettingsContainer>
            <ThemeItem />
          </SettingsContainer> */}
          {/* Dieu khoan dich vu */}

          <SettingsContainer>
            <SettingsItem
              text="account.terms"
              showArrow={true}
              onPress={() => router.push('/account/terms')}
              icon={<RenderIcon IconComponent={Essay} isDark={isDark} />}
            />
          </SettingsContainer>

          <SettingsContainer>
            <SettingsItem
              text="account.customer.support"
              showArrow={true}
              onPress={() => router.push('/account/support')}
              icon={<RenderIcon IconComponent={Headphone} isDark={isDark} />}
            />
          </SettingsContainer>

          <SettingsContainer>
            <SettingsItem
              text="account.customer.invite"
              showArrow={true}
              icon={<RenderIcon IconComponent={UserPlus} isDark={isDark} />}
              onPress={() => router.push('/account/invite')}
            />
          </SettingsContainer>

          <SettingsContainer>
            <SettingsItem
              text="account.customer.survey"
              showArrow={true}
              icon={
                <RenderIcon IconComponent={ClipboardCheck} isDark={isDark} />
              }
              onPress={() => router.push('/account/survey')}
            />
          </SettingsContainer>

          <SettingsContainer>
            <SettingsItem
              text="account.guide"
              icon={<RenderIcon IconComponent={Play} isDark={isDark} />}
            />
          </SettingsContainer>

          <SettingsContainer>
            <SettingsItem
              text="account.version"
              value={Env.EXPO_PUBLIC_VERSION}
              icon={<RenderIcon IconComponent={Info} isDark={isDark} />}
            />
          </SettingsContainer>

          <LogoutButton loading={isLoggingOut} onPress={() => void handleLogout()} />
        </View>
      </ScrollView>
    </View>
  );
}
