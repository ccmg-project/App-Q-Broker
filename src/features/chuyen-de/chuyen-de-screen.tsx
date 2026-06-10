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

type Course = {
  id: string;
  badge: string;
  imageTitle: string;
  imageSubtag?: string;
  category: string;
  name: string;
  level: string;
  language: string;
  isFree: boolean;
  bgColor: string;
};

const COURSES: Course[] = [
  {
    id: '1',
    badge: 'GRESA',
    imageTitle: '',
    imageSubtag: '',
    category: 'CHUYÊN ĐỀ ĐÀO TẠO',
    name: 'Chuyên đề 1: Các quy định pháp luật về  kinh doanh bất động sản',
    level: 'Cơ bản',
    language: 'Vietnamese',
    isFree: true,
    bgColor: '#1B3A6B',
  },
  {
    id: '2',
    badge: 'GRESA',
    imageTitle: 'PHÁP LUẬT DÂN SỰ TRONG BẤT ĐỘNG SẢN',
    category: 'CHUYÊN ĐỀ ĐÀO TẠO',
    name: 'Chuyên đề 2: Các quy định pháp luật về nhà ở liên quan đến kinh doanh bất động sản',
    level: 'Cơ bản',
    language: 'Vietnamese',
    isFree: true,
    bgColor: '#2C3E2D',

  },
  {
    id: '3',
    badge: 'GRESA',
    imageTitle: 'PHÁP LUẬT VỀ CÔNG CHỨNG BẤT ĐỘNG SẢN',
    category: 'CHUYÊN ĐỀ ĐÀO TẠO',
    name: 'Chuyên đề 3: Pháp luật về công chứng liên quan đến kinh doanh bất động sản',
    level: 'Cơ bản',
    language: 'Vietnamese',
    isFree: true,
    bgColor: '#3D2B1F',
  },
  {
    id: '4',
    badge: 'GRESA',
    imageTitle: '',
    category: 'CHUYÊN ĐỀ ĐÀO TẠO',
    name: 'Chuyên đề 4: Các quy định về thuế và phí trong kinh doanh bất động sản',
    level: 'Cơ bản',
    language: 'Vietnamese',
    isFree: true,
    bgColor: '#1A2A3A',
  },
];

function CourseCard({ item }: { item: Course }) {
  return (
    <Pressable className="mx-4 mb-4 overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-neutral-800">
      {/* Image area */}
      <View
        className="h-40 items-center justify-center px-4 py-3"
        style={{ backgroundColor: item.bgColor }}
      >
        <View className="absolute top-3 left-3 rounded-sm bg-black/50 px-2 py-0.5">
          <Text className="text-xs font-bold tracking-wider text-white">
            {item.badge}
          </Text>
        </View>
        <Text
          className="text-center text-base font-bold text-white"
          numberOfLines={3}
        >
          {item.imageTitle}
        </Text>
        {item.imageSubtag && (
          <View className="mt-2 rounded-full bg-green-600/80 px-3 py-1">
            <Text className="text-xs font-medium text-white">

              {item.imageSubtag}
            </Text>
          </View>
        )}
      </View>

      {/* Info area */}
      <View className="p-3">
        <Text className="mb-1 text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
          {item.category}
        </Text>
        <Text
          className="mb-2 text-sm/5 font-semibold text-neutral-800 dark:text-neutral-100"
          numberOfLines={2}
        >
          {item.name}
        </Text>
        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-neutral-500 dark:text-neutral-400">
            •
            {' '}
            {item.level}
            {'  '}
            •
            {item.language}
          </Text>
          {item.isFree && (
            <View className="rounded-sm border border-neutral-400 px-2 py-0.5 dark:border-neutral-500">
              <Text className="text-xs font-semibold text-neutral-600 dark:text-neutral-300">
                FREE
              </Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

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
        renderItem={({ item }) => <CourseCard item={item} />}
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 32 }}
      />

    </SafeAreaView>
  );
}
