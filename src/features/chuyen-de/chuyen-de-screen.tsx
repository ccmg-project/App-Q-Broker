import { useRouter } from 'expo-router';
import * as React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  FocusAwareStatusBar,
  List,
  Pressable,
  Text,
  View,
} from '@/components/ui';

import { CourseCard } from './components/course-card';
import { PoweredByFooter } from './components/powered-by-footer';
import { COURSES } from './mock-data';

export function ChuyenDeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-neutral-100 dark:bg-neutral-900" edges={['top']}>
      <FocusAwareStatusBar />

      {/* Header */}
      <View className="flex-row items-center border-b border-neutral-200 bg-white px-2 py-3 dark:border-neutral-700 dark:bg-neutral-800">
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

      {/* Course List */}
      <List
        data={COURSES}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <CourseCard
            item={item}
            onPress={() =>
              router.push({
                pathname: '/chuyen-de-chi-tiet/[id]',
                params: { id: item.id },
              })}
          />
        )}
        ListFooterComponent={<PoweredByFooter />}
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 32 }}
      />

    </SafeAreaView>
  );
}
