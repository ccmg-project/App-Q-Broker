import type { ImageSourcePropType } from 'react-native';
import { useRouter } from 'expo-router';
import * as React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  FocusAwareStatusBar,
  Image,
  List,
  Pressable,
  Text,
  View,
} from '@/components/ui';

type Course = {
  id: string;
  badge: string;
  image: ImageSourcePropType;
  imageSubtag?: string;
  category: string;
  name: string;
  level: string;
  language: string;
  isFree: boolean;
};

const COURSES: Course[] = [
  {
    id: '1',
    badge: 'GRESA',
    image: require('@/assets/courses/course-1.jpg'),
    imageSubtag: '',
    category: 'CHUYÊN ĐỀ ĐÀO TẠO',
    name: 'Chuyên đề 1: Các quy định pháp luật về  kinh doanh bất động sản',
    level: 'Cơ bản',
    language: 'Vietnamese',
    isFree: true,
  },
  {
    id: '2',
    badge: 'GRESA',
    image: require('@/assets/courses/course-2.jpg'),
    category: 'CHUYÊN ĐỀ ĐÀO TẠO',
    name: 'Chuyên đề 2: Các quy định pháp luật về nhà ở liên quan đến kinh doanh bất động sản',
    level: 'Cơ bản',
    language: 'Vietnamese',
    isFree: true,
  },
  {
    id: '3',
    badge: 'GRESA',
    image: require('@/assets/courses/course-3.jpg'),
    category: 'CHUYÊN ĐỀ ĐÀO TẠO',
    name: 'Chuyên đề 3: Pháp luật về công chứng liên quan đến kinh doanh bất động sản',
    level: 'Cơ bản',
    language: 'Vietnamese',
    isFree: true,
  },
  {
    id: '4',
    badge: 'GRESA',
    image: require('@/assets/courses/course-4.jpg'),
    category: 'CHUYÊN ĐỀ ĐÀO TẠO',
    name: 'Chuyên đề 4: Các quy định về thuế và phí trong kinh doanh bất động sản',
    level: 'Cơ bản',
    language: 'Vietnamese',
    isFree: true,
  },
];

function CourseCard({
  item,
  onPress,
}: {
  item: Course;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{ aspectRatio: 2 }}
      className="mx-4 mb-4 overflow-hidden rounded-2xl shadow-sm"
    >
      {/* Ảnh nền lấp đầy toàn bộ box trên mọi kích thước màn hình */}
      <Image
        source={item.image}
        contentFit="cover"
        className="absolute inset-0 size-full"
      />

      {/* Lớp phủ tối để chữ trắng dễ đọc */}
      <View className="absolute inset-0 bg-black/40" />

      {/* Badge GRESA */}
      <View className="absolute top-3 left-3 rounded-md bg-black/60 px-3 py-1">
        <Text className="text-xs font-bold tracking-wider text-white">
          {item.badge}
        </Text>
      </View>

      {/* Nội dung đè lên ảnh */}
      <View className="absolute inset-x-0 bottom-0 p-4">
        <Text className="mb-1 text-xs font-semibold tracking-widest text-neutral-200 uppercase">
          {item.category}
        </Text>
        <Text
          className="mb-3 text-lg font-bold text-white"
          numberOfLines={2}
        >
          {item.name}
        </Text>
        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-neutral-200">
            •
            {' '}
            {item.level}
            {'   '}
            •
            {' '}
            {item.language}
          </Text>
          {item.isFree && (
            <Text className="text-sm font-bold text-white">FREE</Text>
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
        ListFooterComponent={(
          <View className="mt-8 items-center pb-2">
            <Text className="tracking-widest text-neutral-400 uppercase" style={{ fontSize: 9 }}>
              Powered by
              {' '}
              <Text className="font-bold text-neutral-500" style={{ fontSize: 9 }}>AUTOMATIONLAND.VN</Text>
            </Text>
          </View>
        )}
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 32 }}
      />

    </SafeAreaView>
  );
}
