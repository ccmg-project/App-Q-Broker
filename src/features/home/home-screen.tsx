import { useState } from 'react';

import { PoweredByFooter } from '@/components/powered-by-footer';
import {
  FocusAwareStatusBar,
  ScrollView,
  View,
} from '@/components/ui';
import { NotificationBanner } from '@/features/home/components/notification-banner';
import { MOCK_USER } from '@/features/home/user-mock';
import { ExploreCourses } from './components/explore-courses';
import { HomeHeader } from './components/home-header';
import { HomeMenu } from './components/home-menu';
import { NavigationGrid } from './components/navigation-grid';
import { SliderCanvas } from './components/slider-canvas';

export function HomeScreen() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      <HomeHeader userName={MOCK_USER.name} onMenuPress={() => setShowMenu(true)} />

      <View className="px-4 pt-2">
        <NotificationBanner />
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4">

          <SliderCanvas />

          <NavigationGrid />

          <ExploreCourses />

          <PoweredByFooter className="items-center pb-6" />
        </View>
      </ScrollView>

      <HomeMenu
        visible={showMenu}
        onClose={() => setShowMenu(false)}
        userName={MOCK_USER.name}
        avatar={MOCK_USER.avatar}
      />
    </View>
  );
}
