import {
  FocusAwareStatusBar,
  ScrollView,
  View,
} from '@/components/ui';
import { NotificationBanner } from '@/features/home/components/notification-banner';
import { ExploreCourses } from './components/explore-courses';
import { NavigationGrid } from './components/navigation-grid';
import { SliderCanvas } from './components/slider-canvas';

export function HomeScreen() {
  return (
    <>
      <FocusAwareStatusBar />
      <ScrollView>
        <View className="flex-1 px-4 pt-4 pb-8">
          {/* Notification Banner */}
          <NotificationBanner />

          {/* Canvas */}
          <SliderCanvas />

          {/* NavigationGrid */}
          <NavigationGrid />

          <ExploreCourses />
        </View>
      </ScrollView>
    </>
  );
}
