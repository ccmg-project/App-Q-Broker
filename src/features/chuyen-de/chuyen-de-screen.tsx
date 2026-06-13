import { useRouter } from 'expo-router';
import * as React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  FocusAwareStatusBar,
  Pressable,
  ScrollView,
  Text,
  View,
} from '@/components/ui';

import { CourseCard } from './components/course-card';
import { PoweredByFooter } from './components/powered-by-footer';
import { COURSES } from './mock-data';

export function ChuyenDeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-neutral-100 dark:bg-neutral-900">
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
        <View className="flex-row items-center">
          <Pressable className="p-2" hitSlop={8}>
            <Text className="text-sm text-neutral-600 dark:text-neutral-300">•••</Text>
          </Pressable>
          <Pressable
            onPress={() => router.back()}
            className="p-2"
            hitSlop={8}
          >
            <Text className="text-base text-neutral-600 dark:text-neutral-300">✕</Text>
          </Pressable>
        </View>
      </View>
      <ScrollView
        contentContainerStyle={{ paddingVertical: 16, paddingBottom: 32 }}
        className="px-4"
      >
        {COURSES.map(item => (
          <View key={item.id} className="mb-3">
            <CourseCard
              item={item}
              onPress={() =>
                router.push({
                  pathname: '/chuyen-de-chi-tiet/[id]',
                  params: { id: item.id },
                })}
            />
          </View>
        ))}
        <PoweredByFooter />
      </ScrollView>

    </View>
  );
}
