import {
  Button,
  FocusAwareStatusBar,
  ScrollView,
  Text,
  View,
} from '@/components/ui';
import { NotificationBanner } from '@/features/home/components/notification-banner';
import { translate } from '@/lib/i18n';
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

          {/* Features Section */}
          <View className="mb-8">
            <Text className="mb-4 text-xl font-bold">
              {translate('home.features')}
            </Text>
          </View>
        </View>
      </ScrollView>
    </>
  );
}
