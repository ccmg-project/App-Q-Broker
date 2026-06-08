import {
  FocusAwareStatusBar,
  ScrollView,
  Text,
  View,
  Button,
} from '@/components/ui';
import { translate } from '@/lib/i18n';

export function HomeScreen() {
  return (
    <>
      <FocusAwareStatusBar />
      <ScrollView>
        <View className="flex-1 px-4 pt-16 pb-8">
          {/* Title */}
          <Text className="text-3xl font-bold mb-2">
            {translate('home.title')}
          </Text>

          {/* Greeting */}
          <Text className="text-2xl font-semibold text-blue-500 mb-6">
            {translate('home.greeting')}
          </Text>

          {/* Description */}
          <Text className="text-base text-neutral-600 dark:text-neutral-400 mb-8 leading-6">
            {translate('home.description')}
          </Text>

          {/* Features Section */}
          <View className="mb-8">
            <Text className="text-xl font-bold mb-4">
              {translate('home.features')}
            </Text>
            <View className="rounded-md border border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 overflow-hidden">
              <Text className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-700 last:border-b-0">
                {translate('home.feature1')}
              </Text>
              <Text className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-700 last:border-b-0">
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
              <Text className="text-white font-semibold">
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

