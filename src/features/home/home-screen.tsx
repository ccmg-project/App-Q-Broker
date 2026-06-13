import {
  Button,
  FocusAwareStatusBar,
  ScrollView,
  Text,
  View,
} from '@/components/ui';
import { translate } from '@/lib/i18n';
import { ExploreCourses } from './components/explore-courses';

export function HomeScreen() {
  return (
    <>
      <FocusAwareStatusBar />
      <ScrollView>
        <View className="flex-1 px-4 pt-16 pb-8">
          {/* Title */}
          <Text className="mb-2 text-3xl font-bold">
            {translate('home.title')}
          </Text>
          <ScrollView>
            <View className="flex-1 px-4 pt-16 pb-8">
              {/* Title, Greeting, Description, Features, Buttons... */}
            </View>

            <ExploreCourses />
          </ScrollView>

          {/* Greeting */}
          <Text className="mb-6 text-2xl font-semibold text-blue-500">
            {translate('home.greeting')}
          </Text>

          {/* Description */}
          <Text className="mb-8 text-base/6 text-neutral-600 dark:text-neutral-400">
            {translate('home.description')}
          </Text>

          {/* Features Section */}
          <View className="mb-8">
            <Text className="mb-4 text-xl font-bold">
              {translate('home.features')}
            </Text>
            <View className="overflow-hidden rounded-md border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800">
              <Text className="border-b border-neutral-200 px-4 py-3 last:border-b-0 dark:border-neutral-700">
                {translate('home.feature1')}
              </Text>
              <Text className="border-b border-neutral-200 px-4 py-3 last:border-b-0 dark:border-neutral-700">
                {translate('home.feature2')}
              </Text>
              <Text className="px-4 py-3">
                {translate('home.feature3')}
              </Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View className="gap-3">
            <Button>
              <Text className="font-semibold text-white">
                {translate('home.getStarted')}
              </Text>
            </Button>
            <Button variant="outline">
              <Text className="font-semibold">
                {translate('home.learnMore')}
              </Text>
            </Button>
          </View>
        </View>
      </ScrollView>
    </>
  );
}
