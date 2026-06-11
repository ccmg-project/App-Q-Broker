import {
  Button,
  FocusAwareStatusBar,
  ScrollView,
  Text,
  View,
} from "@/components/ui";
import { NotificationBanner } from "@/features/home/components/notification-banner";
import { translate } from "@/lib/i18n";
import { ExploreCourses } from "./components/explore-courses";
import { NavigationGrid } from "./components/navigation-grid";
import { SliderCanvas } from "./components/slider-canvas";

export function HomeScreen() {
  return (
    <>
      <FocusAwareStatusBar />
      <ScrollView>
        <View className="flex-1 px-4 pt-16 pb-8">
          {/* Title */}
          <Text className="mb-2 text-3xl font-bold">
            {translate("home.title")}
          </Text>
          {/* Notification Banner */}
          <NotificationBanner />

          {/* Canvas */}
          <SliderCanvas />

          {/* NavigationGrid */}
          <NavigationGrid />
          <ScrollView>
            <View className="flex-1 px-4 pt-16 pb-8">
              {/* Title, Greeting, Description, Features, Buttons... */}
            </View>

            <ExploreCourses />
          </ScrollView>

          {/* Features Section */}
          <View className="mb-8">
            <Text className="mb-4 text-xl font-bold">
              {translate("home.features")}
            </Text>
          </View>
        </View>
      </ScrollView>
    </>
  );
}
