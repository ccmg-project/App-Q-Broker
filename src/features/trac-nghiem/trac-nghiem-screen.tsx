import type { SortOption, StatusOption } from './components/filter-modal';
import type { ExamCategory } from './types';
import { useRouter } from 'expo-router';
import * as React from 'react';

import { FlatList, useColorScheme } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  FocusAwareStatusBar,
  Pressable,
  Text,
  View,
} from '@/components/ui';
import { ArrowLeft } from '@/components/ui/icons';
import { useExamList } from './api';
import { CategoryTabs } from './components/category-tabs';
import { ExamCard } from './components/exam-card';
import { FilterModal } from './components/filter-modal';
import { OverallStatsCard } from './components/overall-stats-card';
import { SearchBar } from './components/search-bar';
import { ErrorState, LoadingState } from './components/shared/screen-state';
import { StatsCard } from './components/stats-card';
import { TaoDeModal } from './components/tu-luyen/tao-de-modal';

export function TracNghiemScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === 'dark';
  const iconColor = isDark ? '#ffffff' : '#111827';
  const [activeCategory, setActiveCategory] = React.useState<ExamCategory>('co-so');
  const [search, setSearch] = React.useState('');
  const [sort, setSort] = React.useState<SortOption>('default');
  const [status, setStatus] = React.useState<StatusOption>('all');
  const [showTaoDe, setShowTaoDe] = React.useState(false);

  const { exams, isPending, isError, error, refetch } = useExamList(activeCategory);

  // Query đã lọc sẵn theo danh mục, ở đây chỉ còn lọc tìm kiếm/trạng thái.
  const filteredExams = React.useMemo(() => {
    let result = exams.filter((exam) => {
      const matchSearch = search.trim() === ''
        ? true
        : exam.title.toLowerCase().includes(search.toLowerCase());
      const matchStatus = status === 'all' || exam.status === status;
      return matchSearch && matchStatus;
    });

    if (sort === 'newest') {
      result = [...result].reverse();
    }
    else if (sort === 'oldest') {
      result = [...result];
    }

    return result;
  }, [exams, search, sort, status]);

  const totalInCategory = exams.length;
  const completedInCategory = exams.filter(e => e.status === 'da-lam').length;

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="flex-row items-center border-b border-neutral-200 bg-white px-2 dark:border-neutral-700 dark:bg-neutral-800"
        style={{ paddingTop: insets.top, paddingBottom: 12 }}
      >
        <Pressable onPress={() => router.back()} className="p-2" hitSlop={8}>
          <ArrowLeft color={iconColor} width={24} height={24} />
        </Pressable>
        <Text className="flex-1 text-center text-base font-semibold text-neutral-900 dark:text-white">
          Bộ đề tổng hợp
        </Text>
        <View className="flex-row items-center gap-1.5 pr-1">
          <Pressable className="rounded-xl border border-neutral-300 px-2.5 py-1 dark:border-neutral-600" hitSlop={8}>
            <Text className="text-sm text-neutral-600 dark:text-neutral-300">•••</Text>
          </Pressable>
          <Pressable onPress={() => router.back()} className="rounded-xl border border-neutral-300 px-3 py-1 dark:border-neutral-600" hitSlop={8}>
            <Text className="text-sm font-medium text-neutral-600 dark:text-neutral-300">✕</Text>
          </Pressable>
        </View>
      </View>

      {/* Category tabs */}
      <CategoryTabs active={activeCategory} onChange={setActiveCategory} />

      {isError
        ? <ErrorState error={error} onRetry={refetch} />
        : (
            <FlatList
              data={filteredExams}
              keyExtractor={item => item.id}
              ListHeaderComponent={(
                <>
                  {/* Thống kê tổng của người dùng (GET /v1/exams/statistics) */}
                  <OverallStatsCard />

                  {/* Stats card (đếm cục bộ theo danh mục) */}
                  <StatsCard total={totalInCategory} completed={completedInCategory} />

                  {/* Tạo đề ngẫu nhiên / tự luyện */}
                  <Pressable
                    onPress={() => setShowTaoDe(true)}
                    className="mx-4 mt-4 items-center justify-center rounded-2xl bg-[#1a3470] py-3.5"
                  >
                    <Text className="text-sm font-semibold text-white">
                      🎲 Tạo đề ngẫu nhiên
                    </Text>
                  </Pressable>

                  {/* Search bar */}
                  <SearchBar value={search} onChangeText={setSearch} />

                  {/* Section title + filter */}
                  <View className="m-4 flex-row items-center justify-between">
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
                      params: { id: item.id, category: activeCategory },
                    })}
                />
              )}
              ListEmptyComponent={
                isPending
                  ? <LoadingState label="Đang tải danh sách đề…" />
                  : (
                      <View className="mt-10 items-center">
                        <Text className="text-sm text-neutral-400">Không tìm thấy đề thi</Text>
                      </View>
                    )
              }
              contentContainerStyle={{ paddingBottom: 32 }}
              showsVerticalScrollIndicator={false}
            />
          )}

      <TaoDeModal
        visible={showTaoDe}
        category={activeCategory}
        onClose={() => setShowTaoDe(false)}
      />
    </View>
  );
}
