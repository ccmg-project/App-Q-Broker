import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { PoweredByFooter } from '@/components/powered-by-footer';
import {
  FocusAwareStatusBar,
  ScrollView,
  View,
} from '@/components/ui';
import { BannerCarousel } from '@/features/home/components/banner-carousel';
import { NotificationBanner } from '@/features/home/components/notification-banner';
import { authLog, useMe } from '@/lib/auth';
import { authStore } from '@/lib/auth/store';
import { BannerPosition } from '@/lib/banners';
import { translate } from '@/lib/i18n';
import { ExploreCourses } from './components/explore-courses';
import { HomeHeader } from './components/home-header';
import { HomeMenu } from './components/home-menu';
import { NavigationGrid } from './components/navigation-grid';

export function HomeScreen() {
  const [showMenu, setShowMenu] = useState(false);
  const user = authStore.use.user();
  const { refresh: refreshMe } = useMe();

  // Chỉ refresh khi tab Home được focus, không refresh mỗi lần re-render.
  useFocusEffect(
    useCallback(() => {
      authLog.debug('home', 'focus → refresh /v1/auth/me');
      void refreshMe();
    }, [refreshMe]),
  );

  const userName = user?.name ?? translate('settings.guest');
  const avatar = user?.avatar ?? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80';

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      <HomeHeader userName={userName} onMenuPress={() => setShowMenu(true)} />

      <View className="px-4 pt-2">
        <NotificationBanner />
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4">

          <BannerCarousel position={BannerPosition.HOME} />

          <NavigationGrid />

          <ExploreCourses />

          <PoweredByFooter className="items-center pb-6" />
        </View>
      </ScrollView>

      <HomeMenu
        visible={showMenu}
        onClose={() => setShowMenu(false)}
        userName={userName}
        avatar={avatar}
      />
    </View>
  );
}
