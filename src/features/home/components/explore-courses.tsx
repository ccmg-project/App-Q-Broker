import { useState } from 'react';
import { Modal } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { twMerge } from 'tailwind-merge';

import { Image, Pressable, ScrollView, Text, View } from '@/components/ui';

type CourseOrg = 'GRESA' | 'TREBS';

type Course = {
  id: string;
  org: CourseOrg;
  title: string;
  tags: string[];
  price: string;
  thumbnail: string;

};

const FILTERS = ['Tất cả', 'GRESA', 'TREBS'] as const;
type Filter = (typeof FILTERS)[number];

const COURSES: Course[] = [
  {
    id: 'gresa-cert',
    org: 'GRESA',
    title: 'KHOÁ HỌC CHỨNG CHỈ MÔI GIỚI',
    tags: ['Nâng cao', 'Vietnamese'],
    price: 'Liên Hệ',
    thumbnail: 'https://picsum.photos/seed/broker-certificate/600/450',
  },
  {
    id: 'gresa-project',
    org: 'GRESA',
    title: 'KHOÁ HỌC MÔI GIỚI DỰ ÁN',
    tags: ['Nâng cao', 'Vietnamese'],
    price: 'Liên Hệ',
    thumbnail: 'https://picsum.photos/seed/broker-project/600/450',
  },
  {
    id: 'gresa-international',
    org: 'GRESA',
    title: 'KHOÁ HỌC MÔI GIỚI QUỐC TẾ',
    tags: ['Cơ bản', 'Vietnamese'],
    price: 'Liên Hệ',
    thumbnail: 'https://picsum.photos/seed/broker-international/600/450',
  },
  {
    id: 'gresa-management',
    org: 'GRESA',
    title: 'KHOÁ HỌC QUẢN LÝ SÀN',
    tags: ['Cơ bản', 'Vietnamese'],
    price: 'Liên Hệ',
    thumbnail: 'https://picsum.photos/seed/broker-management/600/450',
  },
  {
    id: 'gresa-ai',
    org: 'GRESA',
    title: 'ỨNG DỤNG AI VÀO BĐS',
    tags: ['Cơ bản', 'Vietnamese'],
    price: 'Liên Hệ',
    thumbnail: 'https://picsum.photos/seed/broker-ai/600/450',
  },
  {
    id: 'gresa-overseas',
    org: 'GRESA',
    title: 'KHOÁ HỌC MÔI GIỚI KIỀU BÀO',
    tags: ['Cơ bản', 'Vietnamese'],
    price: 'Liên Hệ',
    thumbnail: 'https://picsum.photos/seed/broker-overseas/600/450',
  },
  {
    id: 'gresa-marketing',
    org: 'GRESA',
    title: 'KHOÁ HỌC MARKETING BĐS',
    tags: ['Cơ bản', 'Vietnamese'],
    price: 'Liên Hệ',
    thumbnail: 'https://picsum.photos/seed/broker-marketing/600/450',
  },
  {
    id: 'gresa-street',
    org: 'GRESA',
    title: 'KHOÁ HỌC MÔI GIỚI NHÀ PHỐ',
    tags: ['Cơ bản', 'Vietnamese'],
    price: 'Liên Hệ',
    thumbnail: 'https://picsum.photos/seed/broker-street/600/450',
  },
  {
    id: 'trebs-fengshui',
    org: 'TREBS',
    title:
      'FREE Online Seminar: Feng Shui & Vastu Shastra and Their Impact on Real Estate',
    tags: ['Professional', 'English'],
    price: 'FREE',
    thumbnail: 'https://picsum.photos/seed/fengshui-seminar/600/450',
  },
  {
    id: 'trebs-phuket',
    org: 'TREBS',
    title: 'Property Trend & Legal Guide in Phuket 2026',
    tags: ['Professional', 'Thai'],
    price: '1,290 Baht/Per',
    thumbnail: 'https://picsum.photos/seed/phuket-2026/600/450',
  },
  {
    id: 'trebs-pattaya',
    org: 'TREBS',
    title: 'Property Trend & Legal Guide in Pattaya 2026',
    tags: ['Seminar', 'Thai'],
    price: '990 Baht/Per',
    thumbnail: 'https://picsum.photos/seed/pattaya-2026/600/450',
  },
  {
    id: 'trebs-chiangmai',
    org: 'TREBS',
    title: 'Property Trend & Legal Guide in Chiang Mai 2026',
    tags: ['Professional', 'Thai'],
    price: '990 Baht/Per',
    thumbnail: 'https://picsum.photos/seed/chiangmai-2026/600/450',
  },
  {
    id: 'trebs-khonkaen',
    org: 'TREBS',
    title: 'Property Trend & Legal Guide in Khon Kaen 2026',
    tags: ['Professional', 'Thai'],
    price: '990 Baht/Per',
    thumbnail: 'https://picsum.photos/seed/khonkaen-2026/600/450',
  },
  {
    id: 'trebs-bangkok',
    org: 'TREBS',
    title: 'Property Trend & Legal Guide in Bangkok 2026',
    tags: ['Professional', 'Thai'],
    price: '990 Baht/Per',
    thumbnail: 'https://picsum.photos/seed/bangkok-2026/600/450',
  },
];

export function ExploreCourses() {
  const [activeFilter, setActiveFilter] = useState<Filter>('Tất cả');
  const [showNotice, setShowNotice] = useState(false);

  const courses
    = activeFilter === 'Tất cả'
      ? COURSES
      : COURSES.filter(course => course.org === activeFilter);

  return (
    <View className="mb-8">
      <View className="mb-4 flex-row items-center justify-between px-4">
        <Text className="text-2xl font-bold">Khám phá khóa học</Text>
        <Pressable
          accessibilityRole="button"
          className="size-11 items-center justify-center rounded-full bg-neutral-200 dark:bg-neutral-700"
        >
          <FilterIcon />
        </Pressable>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
        <View className="flex-row gap-2 px-4">
          {FILTERS.map(filter => (
            <Pressable
              key={filter}
              accessibilityRole="button"
              onPress={() => setActiveFilter(filter)}
              className={twMerge(
                'rounded-full border border-transparent px-5 py-2.5',
                activeFilter === filter
                  ? 'bg-neutral-300 dark:bg-neutral-600'
                  : 'border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800',
              )}
            >
              <Text
                className={twMerge(
                  'text-sm font-semibold',
                  activeFilter === filter
                    ? 'text-neutral-900 dark:text-white'
                    : 'text-neutral-500 dark:text-neutral-400',
                )}
              >
                {filter}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <View className="gap-4 px-4">
        {courses.map(course => (
          <CourseCard
            key={course.id}
            course={course}
            onPress={() => setShowNotice(true)}
          />
        ))}
      </View>

      <Modal
        visible={showNotice}
        transparent
        animationType="fade"
        onRequestClose={() => setShowNotice(false)}
      >
        <View className="flex-1 items-center justify-center bg-black/50 px-8">
          <View className="w-full items-center rounded-2xl bg-white p-6 dark:bg-neutral-800">
            <View className="mb-4 size-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-950">
              <BellIcon />
            </View>
            <Text className="mb-2 text-xl font-bold text-neutral-900 dark:text-white">
              Thông báo
            </Text>
            <Text className="mb-6 text-center text-base text-neutral-500 dark:text-neutral-400">
              Tính năng này hiện đang trong quá trình phát triển và kiểm thử
              hệ thống. Vui lòng quay lại sau!
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => setShowNotice(false)}
              className="w-full items-center rounded-xl bg-blue-600 py-4"
            >
              <Text className="text-base font-semibold text-white">
                Tôi đã hiểu
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function CourseCard({
  course,
  onPress,
}: {
  course: Course;
  onPress?: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="relative h-50 overflow-hidden rounded-2xl"
    >
      <Image
        source={{ uri: course.thumbnail }}
        className="absolute inset-0 size-full"
        contentFit="cover"
      />
      <View className="absolute inset-0 bg-black/35" />

      <View className="absolute top-3 left-3 rounded-md bg-neutral-900/80 px-3 py-1">
        <Text className="text-xs font-bold tracking-wide text-white">
          {course.org}
        </Text>
      </View>

      <View className="absolute inset-x-0 bottom-0 gap-2 bg-black/40 p-3">
        <Text
          className="text-lg font-extrabold text-white uppercase"
          numberOfLines={2}
        >
          {course.title}
        </Text>

        <View className="flex-row items-end justify-between">
          <Text className="mb-1 flex-1 pr-2 text-xs text-neutral-200" numberOfLines={1}>
            {course.tags.map(tag => `• ${tag}`).join('  ')}
          </Text>
          <View className="rounded-md bg-neutral-800/80 px-3 py-1.5">
            <Text className="text-sm font-bold text-white">{course.price}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

function FilterIcon({ color = '#475569' }: { color?: string }) {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Path d="M4 6h16M4 12h16M4 18h16" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Circle cx={9} cy={6} r={2} fill="white" stroke={color} strokeWidth={2} />
      <Circle cx={16} cy={12} r={2} fill="white" stroke={color} strokeWidth={2} />
      <Circle cx={10} cy={18} r={2} fill="white" stroke={color} strokeWidth={2} />
    </Svg>
  );
}

function BellIcon({ color = '#2563EB' }: { color?: string }) {
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2a6 6 0 0 0-6 6c0 7-3 9-3 9h18s-3-2-3-9a6 6 0 0 0-6-6Z"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <Path
        d="M10 21a2 2 0 0 0 4 0"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}
