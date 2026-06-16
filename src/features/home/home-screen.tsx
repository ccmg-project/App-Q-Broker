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

      {/* Header cố định */}
      <HomeHeader userName={MOCK_USER.name} onMenuPress={() => setShowMenu(true)} />

      {/* Ô thông báo cố định, không cuộn theo trang */}
      <View className="px-4 pt-2">
        <NotificationBanner />
      </View>

      {/* Phần cuộn */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4">
          {/* Canvas */}
          <SliderCanvas />

          {/* NavigationGrid */}
          <NavigationGrid />

          <ExploreCourses />

          <PoweredByFooter className="items-center pb-6" />
        </View>
      </ScrollView>

      {/* Menu toàn màn hình, mở từ nút hamburger trên header */}
      <HomeMenu
        visible={showMenu}
        onClose={() => setShowMenu(false)}
        userName={MOCK_USER.name}
        avatar={MOCK_USER.avatar}
      />
    </View>
  );
}
