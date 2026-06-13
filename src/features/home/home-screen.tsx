import {
  FocusAwareStatusBar,
  ScrollView,
  Text,
  View,
} from '@/components/ui';
import { NotificationBanner } from '@/features/home/components/notification-banner';
import { translate } from '@/lib/i18n';
import { ExploreCourses } from './components/explore-courses';
import { NavigationGrid } from './components/navigation-grid';
import { SliderCanvas } from './components/slider-canvas';

export function HomeScreen() {
  return (
    <>
      <FocusAwareStatusBar />
      <ScrollView>
        <View className="px-4 pt-16 pb-8">
          {/* Title */}
          <Text className="mb-2 text-3xl font-bold">
            {translate('home.title')}
          </Text>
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
