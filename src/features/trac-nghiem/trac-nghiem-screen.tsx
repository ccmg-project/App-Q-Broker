import type { SortOption, StatusOption } from './components/filter-modal';
import type { ExamCategory } from './types';
import { useRouter } from 'expo-router';
import * as React from 'react';

import { FlatList } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  FocusAwareStatusBar,
  Pressable,
  Text,
  View,
} from '@/components/ui';
import { CategoryTabs } from './components/category-tabs';
import { ExamCard } from './components/exam-card';
import { FilterModal } from './components/filter-modal';
import { SearchBar } from './components/search-bar';
import { StatsCard } from './components/stats-card';
import { EXAMS } from './mock-data';

export function TracNghiemScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = React.useState<ExamCategory>('co-so');
  const [search, setSearch] = React.useState('');
  const [sort, setSort] = React.useState<SortOption>('default');
  const [status, setStatus] = React.useState<StatusOption>('all');

  const filteredExams = React.useMemo(() => {
    let result = EXAMS.filter((exam) => {
      const matchCategory = exam.category === activeCategory;
      const matchSearch = search.trim() === ''
        ? true
        : exam.title.toLowerCase().includes(search.toLowerCase());
      const matchStatus = status === 'all' || exam.status === status;
      return matchCategory && matchSearch && matchStatus;
    });

    if (sort === 'newest') {
      result = [...result].reverse();
    }
    else if (sort === 'oldest') {
      result = [...result];
    }

    return result;
  }, [activeCategory, search, sort, status]);

  const totalInCategory = EXAMS.filter(e => e.category === activeCategory).length;
  const completedInCategory = EXAMS.filter(
    e => e.category === activeCategory && e.status === 'da-lam',
  ).length;

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="flex-row items-center border-b border-neutral-200 bg-white px-2 dark:border-neutral-700 dark:bg-neutral-800"
        style={{ paddingTop: insets.top, paddingBottom: 12 }}
      >
        <Pressable onPress={() => router.back()} className="p-2" hitSlop={8}>
          <Text className="text-lg text-neutral-800 dark:text-white">←</Text>
        </Pressable>
        <Text className="flex-1 text-center text-base font-semibold text-neutral-900 dark:text-white">
          Bộ đề tổng hợp
        </Text>
        <View className="flex-row items-center">
          <Pressable className="p-2" hitSlop={8}>
            <Text className="text-sm text-neutral-600 dark:text-neutral-300">•••</Text>
          </Pressable>
          <Pressable onPress={() => router.back()} className="p-2" hitSlop={8}>
            <Text className="text-base text-neutral-600 dark:text-neutral-300">✕</Text>
          </Pressable>
        </View>
      </View>

      {/* Category tabs */}
      <CategoryTabs active={activeCategory} onChange={setActiveCategory} />

      <FlatList
        data={filteredExams}
        keyExtractor={item => item.id}
        ListHeaderComponent={(
          <>
            {/* Stats card */}
            <StatsCard total={totalInCategory} completed={completedInCategory} />

            {/* Search bar */}
            <SearchBar value={search} onChangeText={setSearch} />

            {/* Section title + filter */}
            <View className="mx-4 mt-4 mb-4 flex-row items-center justify-between">
              <Text className="text-sm font-semibold text-neutral-800 dark:text-white">
                Tất cả đề kiểm tra
              </Text>
              <FilterModal
                onApply={({ sort: newSort, status: newStatus }) => {
                  setSort(newSort);
                  setStatus(newStatus);
                }}
                onReset={() => {
                  setSort('default');
                  setStatus('all');
                }}
              />
            </View>
          </>
        )}
        renderItem={({ item }) => (
          <ExamCard
            item={item}
            onPress={() =>
              router.push({
                pathname: '/trac-nghiem/chi-tiet/[id]',
                params: { id: item.id },
              })}
          />
        )}
        ListEmptyComponent={(
          <View className="mt-10 items-center">
            <Text className="text-sm text-neutral-400">Không tìm thấy đề thi</Text>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
