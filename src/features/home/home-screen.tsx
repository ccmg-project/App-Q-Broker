import {
  FocusAwareStatusBar,
  ScrollView,
  View,
} from '@/components/ui';
import { NotificationBanner } from '@/features/home/components/notification-banner';
import { MOCK_USER } from '@/features/home/user-mock';
import { ExploreCourses } from './components/explore-courses';
import { HomeHeader } from './components/home-header';
import { NavigationGrid } from './components/navigation-grid';
import { SliderCanvas } from './components/slider-canvas';

export function HomeScreen() {
  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      {/* Header cố định */}
      <HomeHeader userName={MOCK_USER.name} />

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
        </View>
      </ScrollView>
    </View>
  );
}
