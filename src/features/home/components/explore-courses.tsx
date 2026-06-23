import type {
  Course,
  CourseFilters,
  Filter,
  FilterKey,
} from '@/features/home/course-types';

import { useState } from 'react';
import { twMerge } from 'tailwind-merge';
import { useUniwind } from 'uniwind';

import { colors, Image, Pressable, ScrollView, Text, useModal, View } from '@/components/ui';
import { Filter as FilterIcon } from '@/components/ui/icons';
import { UnderDevelopmentModal } from '@/components/under-development-modal';
import { FilterModal } from '@/features/home/components/course-filter';
import { EMPTY_FILTERS, FILTERS } from '@/features/home/course-types';
import { COURSES } from '@/features/home/courses-mock';

function toggleValue(list: string[], value: string): string[] {
  return list.includes(value)
    ? list.filter(item => item !== value)
    : [...list, value];
}

function matchesFilters(course: Course, filters: CourseFilters): boolean {
  if (filters.price.length > 0 && !filters.price.includes(course.priceType)) {
    return false;
  }
  if (filters.level.length > 0 && !filters.level.includes(course.level)) {
    return false;
  }
  if (filters.format.length > 0 && !filters.format.includes(course.format)) {
    return false;
  }
  if (
    filters.language.length > 0
    && !filters.language.includes(course.language)
  ) {
    return false;
  }
  return true;
}

export function ExploreCourses() {
  const [activeFilter, setActiveFilter] = useState<Filter>('GRESA');
  const [showNotice, setShowNotice] = useState(false);
  const [filters, setFilters] = useState<CourseFilters>(EMPTY_FILTERS);
  const filterModal = useModal();
  const { theme } = useUniwind();
  const filterIconColor = theme === 'dark' ? colors.neutral[300] : '#475569';

  const courses = COURSES.filter((course) => {
    if (course.org !== activeFilter) {
      return false;
    }
    return matchesFilters(course, filters);
  });

  const handleToggleFilter = (key: FilterKey, value: string) => {
    setFilters(prev => ({ ...prev, [key]: toggleValue(prev[key], value) }));
  };

  return (
    <View className="mt-4 mb-8">
      <View className="mb-4 flex-row items-center justify-between">
        <Text className="text-xl font-bold">Khám phá khóa học</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => filterModal.present()}
          className="size-10 items-center justify-center rounded-full bg-[#d6e6f2] dark:bg-neutral-700"
        >
          <FilterIcon width={20} height={20} color={filterIconColor} />
        </Pressable>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
        <View className="flex-row gap-3">
          {FILTERS.map(filter => (
            <Pressable
              key={filter}
              accessibilityRole="button"
              onPress={() => setActiveFilter(filter)}
              className={twMerge(
                'rounded-xl border border-transparent px-6 py-2.5',
                activeFilter === filter
                  ? 'bg-[#d7e0ea] dark:bg-neutral-600'
                  : 'border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800',
              )}
            >
              <Text
                className={twMerge(
                  'text-sm',
                  activeFilter === filter
                    ? 'font-bold text-neutral-800 dark:text-white'
                    : 'font-semibold text-neutral-400 dark:text-neutral-400',
                )}
              >
                {filter}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {courses.length > 0
        ? (
            <View className="gap-4">
              {courses.map(course => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onPress={() => setShowNotice(true)}
                />
              ))}
            </View>
          )
        : (
            <EmptyState onReset={() => setFilters(EMPTY_FILTERS)} />
          )}

      <UnderDevelopmentModal visible={showNotice} onClose={() => setShowNotice(false)} />

      <FilterModal
        ref={filterModal.ref}
        filters={filters}
        activeProvider={activeFilter}
        onProviderChange={setActiveFilter}
        onToggle={handleToggleFilter}
        onReset={() => setFilters(EMPTY_FILTERS)}
        onApply={() => filterModal.dismiss()}
      />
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
      className="relative h-50 overflow-hidden rounded-3xl"
    >
      <Image
        source={{ uri: course.thumbnail }}
        className="absolute inset-0 size-full"
        contentFit="cover"
      />

      <View className="absolute inset-0 bg-black/40" />

      <View className="absolute top-3 left-3 rounded-xl bg-black/55 px-3.5 py-1.5">
        <Text className="text-xs font-bold tracking-wide text-white">
          {course.org}
        </Text>
      </View>

      <View className="absolute inset-x-0 bottom-0 gap-1 p-4">
        <Text
          className="text-lg font-extrabold text-white uppercase"
          numberOfLines={2}
        >
          {course.title}
        </Text>

        <View className="flex-row items-center justify-between">
          <Text className="flex-1 pr-2 text-xs text-neutral-200" numberOfLines={1}>
            {course.tags.map(tag => `• ${tag}`).join('  ')}
          </Text>
          <View className="rounded-xl bg-white/20 px-4 py-1.5">
            <Text className="text-sm font-bold text-white">{course.price}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <View className="mx-4 items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 py-16 dark:border-neutral-700 dark:bg-neutral-800/50">
      <Text className="text-base text-neutral-400 dark:text-neutral-500">
        Không tìm thấy khóa học phù hợp
      </Text>
      <Pressable accessibilityRole="button" onPress={onReset} className="mt-3">
        <Text className="text-base font-semibold text-blue-600 underline">
          Xóa bộ lọc
        </Text>
      </Pressable>
    </View>
  );
}
