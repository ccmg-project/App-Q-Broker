import type { HistoryFilter } from './types';

import { useRouter } from 'expo-router';
import * as React from 'react';
import { ActivityIndicator } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FocusAwareStatusBar, Pressable, ScrollView, Text, View } from '@/components/ui';
import { Chevron } from '@/components/ui/icons';

import { HistoryItemCard } from './components/history-item-card';
import { HistorySearch } from './components/history-search';
import { HistoryStatsCard } from './components/history-stats-card';
import { HistoryTabs } from './components/history-tabs';
import { useHistoryList } from './hooks/use-history-list';
import { isPassed } from './types';

/**
 * HistoryScreen - danh sách lịch sử làm bài của user hiện tại.
 *
 * Luồng:
 * 1. Mount → useHistoryList() kéo song song stats + list từ BE.
 * 2. Client-side filter theo tab (all/pass/fail) và search theo tên đề.
 * 3. Nhấn item → navigate tới `/history/detail/[id]`.
 */
export function HistoryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { items, stats, isLoading, isError, refetch } = useHistoryList();

  const [activeFilter, setActiveFilter] = React.useState<HistoryFilter>('all');
  const [search, setSearch] = React.useState('');

  const filtered = React.useMemo(() => {
    const term = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchFilter
        = activeFilter === 'all'
          || (activeFilter === 'dat' && isPassed(item))
          || (activeFilter === 'chua-dat' && !isPassed(item));
      const matchSearch
        = term === '' || item.examName.toLowerCase().includes(term);
      return matchFilter && matchSearch;
    });
  }, [items, activeFilter, search]);

  return (
    <View className="flex-1 bg-white dark:bg-neutral-900">
      <FocusAwareStatusBar />

      <View
        className="flex-row items-center border-b border-neutral-200 bg-white px-2 dark:border-neutral-700 dark:bg-neutral-800"
        style={{ paddingTop: insets.top + 4, paddingBottom: 12 }}
      >
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Quay lại"
          className="size-10 items-center justify-center"
          hitSlop={8}
        >
          <Chevron left width={24} height={24} color="#525252" />
        </Pressable>
        <Text className="flex-1 text-center text-base font-semibold text-neutral-900 dark:text-white">
          Lịch sử làm bài
        </Text>
        <View className="size-10" />
      </View>

      {isLoading
        ? (
            <View className="flex-1 items-center justify-center">
              <ActivityIndicator />
              <Text className="mt-2 text-sm text-neutral-500">
                Đang tải lịch sử...
              </Text>
            </View>
          )
        : isError
          ? (
              <View className="flex-1 items-center justify-center px-6">
                <Text className="text-center text-sm text-neutral-500">
                  Không thể tải lịch sử. Vui lòng thử lại.
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={refetch}
                  className="mt-3 rounded-2xl bg-blue-600 px-5 py-2"
                  hitSlop={8}
                >
                  <Text className="text-sm font-semibold text-white">
                    Thử lại
                  </Text>
                </Pressable>
              </View>
            )
          : (
              <ScrollView
                contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
                showsVerticalScrollIndicator={false}
              >
                <View className="mx-4">
                  <HistoryStatsCard stats={stats} />
                </View>

                <HistorySearch value={search} onChange={setSearch} />

                <View className="mt-4">
                  <HistoryTabs active={activeFilter} onChange={setActiveFilter} />
                </View>

                <View className="mx-4 mt-4 mb-2 flex-row items-center justify-between">
                  <Text className="text-base font-bold text-neutral-900 dark:text-white">
                    Chi tiết trắc nghiệm
                  </Text>
                  <Text className="text-sm text-neutral-400 dark:text-neutral-500">
                    (
                    {filtered.length}
                    )
                  </Text>
                </View>

                <View className="mx-4">
                  {filtered.length > 0
                    ? (
                        filtered.map(item => (
                          <HistoryItemCard
                            key={item.id}
                            item={item}
                            onPress={() => router.push({
                              pathname: '/history/detail/[id]',
                              params: { id: item.id },
                            } as any)}
                          />
                        ))
                      )
                    : (
                        <View className="mt-12 items-center">
                          <Text className="text-sm text-neutral-400 dark:text-neutral-500">
                            {search || activeFilter !== 'all'
                              ? 'Không có bài nào phù hợp'
                              : 'Bạn chưa hoàn thành bài thi nào'}
                          </Text>
                        </View>
                      )}
                </View>
              </ScrollView>
            )}
    </View>
  );
}
