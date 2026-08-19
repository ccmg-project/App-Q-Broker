import type { Topic } from '@/lib/topics';
import { useRouter } from 'expo-router';
import * as React from 'react';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  ActivityIndicator,
  FocusAwareStatusBar,
  Pressable,
  ScrollView,
  Text,
  View,
} from '@/components/ui';
import { toTopicError, useTopics } from '@/lib/topics';
import { CourseCard } from './components/course-card';
import { PoweredByFooter } from './components/powered-by-footer';

type TabCategory = Topic['category'];
type CategoryOption = { key: TabCategory; label: string; labelVi: string };

const CATEGORIES: CategoryOption[] = [
  { key: 'CO_SO', label: 'Foundations', labelVi: 'Cơ sở' },
  { key: 'CHUYEN_MON', label: 'Specialized', labelVi: 'Chuyên môn' },
  { key: 'KY_NANG', label: 'Practical Skills', labelVi: 'Kỹ năng' },
];

function categoryLabel(category: Topic['category']): string {
  switch (category) {
    case 'CO_SO':
      return 'Foundations';
    case 'CHUYEN_MON':
      return 'Specialized';
    case 'KY_NANG':
      return 'Practical Skills';
    default:
      return 'Topic';
  }
}

function topicToCourse(topic: Topic) {
  return {
    id: topic.id,
    badge: 'GRESA',
    image: topic.imageUrl,
    category: categoryLabel(topic.category),
    name: topic.topicName,
    level: topic.category === 'CO_SO' ? 'Basic' : 'Advanced',
    language: 'Vietnamese',
    isFree: true,
  };
}

export function TopicScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedTab, setSelectedTab] = React.useState<TabCategory>('CO_SO');

  const { data, isLoading, isError, error } = useTopics({ limit: 50 });
  const topics = data?.topics ?? [];

  const filteredTopics = topics.filter(t => t.category === selectedTab);

  React.useEffect(() => {
    if (isError)
      console.error('[topic-screen] load topics failed', toTopicError(error));
  }, [isError, error]);

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="flex-row items-center border-b border-neutral-200 bg-white px-2 dark:border-neutral-700 dark:bg-neutral-800"
        style={{ paddingTop: insets.top, paddingBottom: 12 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="p-2"
          hitSlop={8}
        >
          <Text className="text-lg text-neutral-800 dark:text-white">←</Text>
        </Pressable>
        <Text className="flex-1 text-center text-base font-semibold text-neutral-900 dark:text-white">
          Chuyên đề
        </Text>
      </View>

      {/* Tabs */}
      <View className="flex-row border-b border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800">
        {CATEGORIES.map(cat => (
          <Pressable
            key={cat.key}
            onPress={() => setSelectedTab(cat.key)}
            className="flex-1 items-center py-3"
          >
            <Text
              className={`text-sm font-medium ${
                selectedTab === cat.key
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-neutral-500 dark:text-neutral-400'
              }`}
            >
              {cat.labelVi}
            </Text>
            {selectedTab === cat.key && (
              <View className="mt-1 h-0.5 w-8 rounded-full bg-blue-600 dark:bg-blue-400" />
            )}
          </Pressable>
        ))}
      </View>

      <ScrollView
        contentContainerStyle={{ paddingVertical: 16, paddingBottom: 32 }}
        className="px-4"
      >
        {isLoading
          ? (
              <View className="flex h-[40vh] items-center justify-center">
                <ActivityIndicator />
              </View>
            )
          : isError
            ? (
                <View className="flex flex-col items-center justify-center px-4 py-16 text-center">
                  <Text className="text-base font-semibold text-neutral-700 dark:text-neutral-200">
                    Failed to load topics
                  </Text>
                  <Text className="mt-1 text-sm text-neutral-500">
                    Please try again later.
                  </Text>
                </View>
              )
            : filteredTopics.length === 0
              ? (
                  <View className="flex flex-col items-center justify-center px-4 py-16 text-center">
                    <Text className="text-base font-semibold text-neutral-700 dark:text-neutral-200">
                      No topics in this category
                    </Text>
                    <Text className="mt-1 text-sm text-neutral-500">
                      Try selecting a different tab.
                    </Text>
                  </View>
                )
              : (
                  filteredTopics.map((topic) => {
                    const course = topicToCourse(topic);
                    return (
                      <View key={topic.id} className="mb-3">
                        <CourseCard
                          item={course}
                          onPress={() =>
                            router.push({
                              pathname: '/topics/detail/[id]',
                              params: {
                                id: topic.id,
                                topicNumber: String(topic.topicNumber ?? ''),
                              },
                            })}
                        />
                      </View>
                    );
                  })
                )}
        <PoweredByFooter />
      </ScrollView>

    </View>
  );
}
