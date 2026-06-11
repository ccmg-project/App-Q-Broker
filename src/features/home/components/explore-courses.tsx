import type { BottomSheetModal as BottomSheetModalRef } from '@gorhom/bottom-sheet';
import type { ReactNode, Ref } from 'react';

import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { useState } from 'react';
import { Modal as RNModal } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { twMerge } from 'tailwind-merge';
import { withUniwind } from 'uniwind';

import { Image, Modal, Pressable, ScrollView, Text, useModal, View } from '@/components/ui';
import { Filter as FilterIcon } from '@/components/ui/icons';

const FilterScrollView = withUniwind(BottomSheetScrollView);

type CourseOrg = 'GRESA' | 'TREBS';
type PriceType = 'free' | 'paid';
type Level = 'basic' | 'intermediate' | 'advanced' | 'professional' | 'seminar';
type Format = 'online' | 'offline' | 'hybrid';
type CourseLanguage = 'vi' | 'en' | 'th';

type Course = {
  id: string;
  org: CourseOrg;
  title: string;
  tags: string[];
  price: string;
  priceType: PriceType;
  level: Level;
  format: Format;
  language: CourseLanguage;
  thumbnail: string;
};

const FILTERS = ['Tất cả', 'GRESA', 'TREBS'] as const;
type Filter = (typeof FILTERS)[number];

type FilterKey = 'price' | 'level' | 'format' | 'language';
type CourseFilters = Record<FilterKey, string[]>;

const EMPTY_FILTERS: CourseFilters = {
  price: [],
  level: [],
  format: [],
  language: [],
};

const PRICE_OPTIONS: { value: PriceType; label: string }[] = [
  { value: 'free', label: 'Miễn phí' },
  { value: 'paid', label: 'Trả phí' },
];

const LEVEL_OPTIONS: { value: Level; label: string }[] = [
  { value: 'basic', label: 'Cơ bản' },
  { value: 'intermediate', label: 'Trung cấp' },
  { value: 'advanced', label: 'Nâng cao' },
  { value: 'professional', label: 'Chuyên nghiệp' },
  { value: 'seminar', label: 'Hội thảo' },
];

const FORMAT_OPTIONS: { value: Format; label: string }[] = [
  { value: 'online', label: 'Trực tuyến' },
  { value: 'offline', label: 'Trực tiếp' },
  { value: 'hybrid', label: 'Kết hợp' },
];

const LANGUAGE_OPTIONS: { value: CourseLanguage; label: string }[] = [
  { value: 'vi', label: 'Tiếng Việt' },
  { value: 'en', label: 'Tiếng Anh' },
  { value: 'th', label: 'Tiếng Thái' },
];

const COURSES: Course[] = [
  {
    id: 'gresa-cert',
    org: 'GRESA',
    title: 'KHOÁ HỌC CHỨNG CHỈ MÔI GIỚI',
    tags: ['Nâng cao', 'Vietnamese'],
    price: 'Liên Hệ',
    priceType: 'paid',
    level: 'advanced',
    format: 'hybrid',
    language: 'vi',
    thumbnail: 'https://picsum.photos/seed/broker-certificate/600/450',
  },
  {
    id: 'gresa-project',
    org: 'GRESA',
    title: 'KHOÁ HỌC MÔI GIỚI DỰ ÁN',
    tags: ['Nâng cao', 'Vietnamese'],
    price: 'Liên Hệ',
    priceType: 'paid',
    level: 'advanced',
    format: 'hybrid',
    language: 'vi',
    thumbnail: 'https://picsum.photos/seed/broker-project/600/450',
  },
  {
    id: 'gresa-international',
    org: 'GRESA',
    title: 'KHOÁ HỌC MÔI GIỚI QUỐC TẾ',
    tags: ['Cơ bản', 'Vietnamese'],
    price: 'Liên Hệ',
    priceType: 'paid',
    level: 'basic',
    format: 'online',
    language: 'vi',
    thumbnail: 'https://picsum.photos/seed/broker-international/600/450',
  },
  {
    id: 'gresa-management',
    org: 'GRESA',
    title: 'KHOÁ HỌC QUẢN LÝ SÀN',
    tags: ['Cơ bản', 'Vietnamese'],
    price: 'Liên Hệ',
    priceType: 'paid',
    level: 'basic',
    format: 'offline',
    language: 'vi',
    thumbnail: 'https://picsum.photos/seed/broker-management/600/450',
  },
  {
    id: 'gresa-ai',
    org: 'GRESA',
    title: 'ỨNG DỤNG AI VÀO BĐS',
    tags: ['Cơ bản', 'Vietnamese'],
    price: 'Liên Hệ',
    priceType: 'paid',
    level: 'basic',
    format: 'online',
    language: 'vi',
    thumbnail: 'https://picsum.photos/seed/broker-ai/600/450',
  },
  {
    id: 'gresa-overseas',
    org: 'GRESA',
    title: 'KHOÁ HỌC MÔI GIỚI KIỀU BÀO',
    tags: ['Cơ bản', 'Vietnamese'],
    price: 'Liên Hệ',
    priceType: 'paid',
    level: 'basic',
    format: 'hybrid',
    language: 'vi',
    thumbnail: 'https://picsum.photos/seed/broker-overseas/600/450',
  },
  {
    id: 'gresa-marketing',
    org: 'GRESA',
    title: 'KHOÁ HỌC MARKETING BĐS',
    tags: ['Cơ bản', 'Vietnamese'],
    price: 'Liên Hệ',
    priceType: 'paid',
    level: 'basic',
    format: 'online',
    language: 'vi',
    thumbnail: 'https://picsum.photos/seed/broker-marketing/600/450',
  },
  {
    id: 'gresa-street',
    org: 'GRESA',
    title: 'KHOÁ HỌC MÔI GIỚI NHÀ PHỐ',
    tags: ['Cơ bản', 'Vietnamese'],
    price: 'Liên Hệ',
    priceType: 'paid',
    level: 'basic',
    format: 'offline',
    language: 'vi',
    thumbnail: 'https://picsum.photos/seed/broker-street/600/450',
  },
  {
    id: 'trebs-fengshui',
    org: 'TREBS',
    title:
      'FREE Online Seminar: Feng Shui & Vastu Shastra and Their Impact on Real Estate',
    tags: ['Professional', 'English'],
    price: 'FREE',
    priceType: 'free',
    level: 'seminar',
    format: 'online',
    language: 'en',
    thumbnail: 'https://picsum.photos/seed/fengshui-seminar/600/450',
  },
  {
    id: 'trebs-phuket',
    org: 'TREBS',
    title: 'Property Trend & Legal Guide in Phuket 2026',
    tags: ['Professional', 'Thai'],
    price: '1,290 Baht/Per',
    priceType: 'paid',
    level: 'professional',
    format: 'offline',
    language: 'th',
    thumbnail: 'https://picsum.photos/seed/phuket-2026/600/450',
  },
  {
    id: 'trebs-pattaya',
    org: 'TREBS',
    title: 'Property Trend & Legal Guide in Pattaya 2026',
    tags: ['Seminar', 'Thai'],
    price: '990 Baht/Per',
    priceType: 'paid',
    level: 'seminar',
    format: 'offline',
    language: 'th',
    thumbnail: 'https://picsum.photos/seed/pattaya-2026/600/450',
  },
  {
    id: 'trebs-chiangmai',
    org: 'TREBS',
    title: 'Property Trend & Legal Guide in Chiang Mai 2026',
    tags: ['Professional', 'Thai'],
    price: '990 Baht/Per',
    priceType: 'paid',
    level: 'professional',
    format: 'offline',
    language: 'th',
    thumbnail: 'https://picsum.photos/seed/chiangmai-2026/600/450',
  },
  {
    id: 'trebs-khonkaen',
    org: 'TREBS',
    title: 'Property Trend & Legal Guide in Khon Kaen 2026',
    tags: ['Professional', 'Thai'],
    price: '990 Baht/Per',
    priceType: 'paid',
    level: 'professional',
    format: 'offline',
    language: 'th',
    thumbnail: 'https://picsum.photos/seed/khonkaen-2026/600/450',
  },
  {
    id: 'trebs-bangkok',
    org: 'TREBS',
    title: 'Property Trend & Legal Guide in Bangkok 2026',
    tags: ['Professional', 'Thai'],
    price: '990 Baht/Per',
    priceType: 'paid',
    level: 'professional',
    format: 'offline',
    language: 'th',
    thumbnail: 'https://picsum.photos/seed/bangkok-2026/600/450',
  },
];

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
  const [activeFilter, setActiveFilter] = useState<Filter>('Tất cả');
  const [showNotice, setShowNotice] = useState(false);
  const [filters, setFilters] = useState<CourseFilters>(EMPTY_FILTERS);
  const filterModal = useModal();

  const courses = COURSES.filter((course) => {
    if (activeFilter !== 'Tất cả' && course.org !== activeFilter) {
      return false;
    }
    return matchesFilters(course, filters);
  });

  const handleToggleFilter = (key: FilterKey, value: string) => {
    setFilters(prev => ({ ...prev, [key]: toggleValue(prev[key], value) }));
  };

  return (
    <View className="mb-8">
      <View className="mb-4 flex-row items-center justify-between px-4">
        <Text className="text-2xl font-bold">Khám phá khóa học</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => filterModal.present()}
          className="size-11 items-center justify-center rounded-full bg-neutral-200 dark:bg-neutral-700"
        >
          <FilterIcon width={18} height={18} color="#475569" />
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

      {courses.length > 0
        ? (
            <View className="gap-4 px-4">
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

      <NoticeModal visible={showNotice} onClose={() => setShowNotice(false)} />

      <FilterModal
        ref={filterModal.ref}
        filters={filters}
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

function NoticeModal({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  return (
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View className="flex-1 items-center justify-center bg-black/50 px-8">
        <View className="w-full items-center rounded-2xl bg-white p-6 dark:bg-neutral-800">
          <View className="mb-4 size-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-950">
            <BellIcon />
          </View>
          <Text className="mb-2 text-xl font-bold text-neutral-900 dark:text-white">
            Thông báo
          </Text>
          <Text className="mb-6 text-center text-base text-neutral-500 dark:text-neutral-400">
            Tính năng này hiện đang trong quá trình phát triển và kiểm thử hệ
            thống. Vui lòng quay lại sau!
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={onClose}
            className="w-full items-center rounded-xl bg-blue-600 py-4"
          >
            <Text className="text-base font-semibold text-white">
              Tôi đã hiểu
            </Text>
          </Pressable>
        </View>
      </View>
    </RNModal>
  );
}

function FilterModal({
  ref,
  filters,
  onToggle,
  onReset,
  onApply,
}: {
  ref?: Ref<BottomSheetModalRef>;
  filters: CourseFilters;
  onToggle: (key: FilterKey, value: string) => void;
  onReset: () => void;
  onApply: () => void;
}) {
  return (
    <Modal ref={ref} snapPoints={['85%']} title="Bộ Lọc">
      <View className="flex-1">
        <View className="flex-row justify-end px-4 pb-2">
          <Pressable accessibilityRole="button" onPress={onReset}>
            <Text className="text-base font-medium text-blue-600 underline">
              Thiết lập lại
            </Text>
          </Pressable>
        </View>

        <FilterScrollView className="flex-1 px-4">
          <FilterSection title="Học phí">
            {PRICE_OPTIONS.map(option => (
              <FilterCheckbox
                key={option.value}
                label={option.label}
                checked={filters.price.includes(option.value)}
                onToggle={() => onToggle('price', option.value)}
              />
            ))}
          </FilterSection>

          <FilterSection title="Cấp độ">
            <View className="flex-row flex-wrap">
              {LEVEL_OPTIONS.map(option => (
                <View key={option.value} className="w-1/2">
                  <FilterCheckbox
                    label={option.label}
                    checked={filters.level.includes(option.value)}
                    onToggle={() => onToggle('level', option.value)}
                  />
                </View>
              ))}
            </View>
          </FilterSection>

          <FilterSection title="Hình thức học">
            {FORMAT_OPTIONS.map(option => (
              <FilterCheckbox
                key={option.value}
                label={option.label}
                checked={filters.format.includes(option.value)}
                onToggle={() => onToggle('format', option.value)}
              />
            ))}
          </FilterSection>

          <FilterSection title="Ngôn ngữ">
            {LANGUAGE_OPTIONS.map(option => (
              <FilterCheckbox
                key={option.value}
                label={option.label}
                checked={filters.language.includes(option.value)}
                onToggle={() => onToggle('language', option.value)}
              />
            ))}
          </FilterSection>

          <View className="h-4" />
        </FilterScrollView>

        <View className="px-4 pt-3 pb-6">
          <Pressable
            accessibilityRole="button"
            onPress={onApply}
            style={{ outlineWidth: 0 }}
            className="items-center rounded-xl bg-blue-600 py-4"
          >
            <Text className="text-base font-semibold text-white">Áp dụng</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

function FilterSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View className="border-b border-neutral-100 py-4 dark:border-neutral-800">
      <Text className="mb-3 text-base font-bold text-neutral-900 dark:text-white">{title}</Text>
      {children}
    </View>
  );
}

function FilterCheckbox({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      onPress={onToggle}
      className="flex-row items-center gap-3 py-2"
    >
      <View
        className={twMerge(
          'size-6 items-center justify-center rounded-md border-2 border-neutral-300 dark:border-neutral-600',
          checked && 'border-blue-600 bg-blue-600',
        )}
      >
        {checked && <CheckIcon />}
      </View>
      <Text className="text-base text-neutral-700 dark:text-neutral-200">
        {label}
      </Text>
    </Pressable>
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

function CheckIcon({ color = '#fff' }: { color?: string }) {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
      <Path d="M5 12l4 4L19 6" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
