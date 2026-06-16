import type { HistoryFilter } from '@/features/home/history-types';

import { useRouter } from 'expo-router';
import * as React from 'react';
import { TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUniwind } from 'uniwind';

import {
  colors,
  FocusAwareStatusBar,
  Pressable,
  ScrollView,
  Text,
  View,
} from '@/components/ui';
import { Chevron, Search } from '@/components/ui/icons';
import { HistoryItemCard } from '@/features/home/components/history-item-card';
import { HistoryStatsCard } from '@/features/home/components/history-stats-card';
import { HistoryTabs } from '@/features/home/components/history-tabs';
import { computeHistoryStats, EXAM_HISTORY, isPassed } from '@/features/home/history-mock';

export function HistoryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { theme } = useUniwind();
  const iconColor = theme === 'dark' ? colors.neutral[300] : colors.neutral[600];

  const [activeFilter, setActiveFilter] = React.useState<HistoryFilter>('all');
  const [search, setSearch] = React.useState('');

  const stats = React.useMemo(() => computeHistoryStats(EXAM_HISTORY), []);

  const filtered = React.useMemo(() => {
    return EXAM_HISTORY.filter((item) => {
      const matchFilter
        = activeFilter === 'all'
          || (activeFilter === 'dat' && isPassed(item))
          || (activeFilter === 'chua-dat' && !isPassed(item));
      const matchSearch
        = search.trim() === ''
          || item.examName.toLowerCase().includes(search.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [activeFilter, search]);

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="flex-row items-center border-b border-neutral-200 bg-white px-2 dark:border-neutral-700 dark:bg-neutral-800"
        style={{ paddingTop: insets.top, paddingBottom: 12 }}
      >
        <Pressable onPress={() => router.back()} className="size-10 items-center justify-center" hitSlop={8}>
          <Chevron left color={iconColor} width={24} height={24} />
        </Pressable>
        <Text className="flex-1 text-center text-base font-semibold text-neutral-900 dark:text-white">
          Lịch sử làm bài
        </Text>
        <View className="size-10" />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
      >
        <HistoryStatsCard stats={stats} />

        {/* Ô tìm kiếm */}
        <View className="mx-4 mt-4 flex-row items-center rounded-xl border border-neutral-200 bg-white px-3 py-2.5 dark:border-neutral-700 dark:bg-neutral-800">
          <Search />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Tìm theo tên đề thi..."
            placeholderTextColor="#a3a3a3"
            className="flex-1 text-sm text-neutral-800 dark:text-white"
            style={{ padding: 0, marginLeft: 8 }}
            returnKeyType="search"
          />
        </View>

        <View className="mt-4">
          <HistoryTabs active={activeFilter} onChange={setActiveFilter} />
        </View>

        {/* Tiêu đề mục */}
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

        {filtered.length > 0
          ? (
              filtered.map(item => <HistoryItemCard key={item.id} item={item} />)
            )
          : (
              <View className="mt-12 items-center">
                <Text className="text-sm text-neutral-400 dark:text-neutral-500">
                  Không có bài nào phù hợp
                </Text>
              </View>
            )}
      </ScrollView>
    </View>
  );
}
