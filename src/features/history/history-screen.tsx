import type { HistoryFilter, HistoryStats } from './types';

import { useRouter } from 'expo-router';
import * as React from 'react';
import { ActivityIndicator, TextInput } from 'react-native';

import Icon from 'react-native-remix-icon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FocusAwareStatusBar, Pressable, ScrollView, Text, View } from '@/components/ui';
import { Chevron } from '@/components/ui/icons';

import { HistoryItemCard } from './components/history-item-card';
import { useHistoryList } from './hooks/use-history-list';
import { isPassed } from './types';

const HISTORY_TABS: { value: HistoryFilter; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'dat', label: 'Đạt' },
  { value: 'chua-dat', label: 'Chưa đạt' },
];

/**
 * Banner hiển thị 3 chỉ số: Tổng bài / Điểm TB / Tỉ lệ đạt.
 * Sử dụng gradient brand background giống template.
 */
function HistoryStatsCard({ stats }: { stats: HistoryStats }) {
  return (
    <View
      className="flex-row items-center rounded-2xl p-5 shadow-md"
      style={{
        backgroundColor: '#1A56DB',
      }}
    >
      <StatColumn value={String(stats.totalAttempts)} label="TỔNG BÀI" />
      <View className="mx-2 h-8 w-px bg-white/30" />
      <StatColumn value={`${stats.averageScore}%`} label="ĐIỂM TB" />
      <View className="mx-2 h-8 w-px bg-white/30" />
      <StatColumn value={`${stats.passRate}%`} label="TỈ LỆ ĐẠT" />
    </View>
  );
}

function StatColumn({ value, label }: { value: string; label: string }) {
  return (
    <View className="flex-1 items-center">
      <Text className="text-2xl font-bold text-white">{value}</Text>
      <Text className="mt-1 text-[10px] font-medium tracking-tighter text-white/70 uppercase">
        {label}
      </Text>
    </View>
  );
}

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
    <View className="flex-1" style={{ backgroundColor: '#EEF5FA' }}>
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="flex-row items-center bg-white px-2"
        style={{
          paddingTop: insets.top + 4,
          paddingBottom: 12,
          borderBottomWidth: 1,
          borderBottomColor: '#E2E8F0',
        }}
      >
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Quay lại"
          className="size-10 items-center justify-center"
          hitSlop={8}
        >
          <Chevron left width={24} height={24} color="#202244" />
        </Pressable>
        <Text className="flex-1 text-center text-base font-semibold" style={{ color: '#202244' }}>
          Lịch sử làm bài
        </Text>
        <View className="size-10" />
      </View>

      {isLoading
        ? (
            <View className="flex-1 items-center justify-center" style={{ backgroundColor: '#EEF5FA' }}>
              <ActivityIndicator color="#1A56DB" />
              <Text className="mt-2 text-sm" style={{ color: '#94A3B8' }}>
                Đang tải lịch sử...
              </Text>
            </View>
          )
        : isError
          ? (
              <View className="flex-1 items-center justify-center px-6" style={{ backgroundColor: '#EEF5FA' }}>
                <Text className="text-center text-sm" style={{ color: '#94A3B8' }}>
                  Không thể tải lịch sử. Vui lòng thử lại.
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={refetch}
                  className="mt-3 rounded-xl px-5 py-2.5"
                  style={{ backgroundColor: '#1A56DB' }}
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
                className="flex-1 px-4 py-4"
              >
                {/* 1. Phần thống kê tổng quát */}
                <HistoryStatsCard stats={stats} />

                {/* 2. Bộ lọc và Tìm kiếm */}
                <View className="mt-5 mb-3">
                  {/* Search Bar */}
                  <View
                    className="mb-3 flex-row items-center rounded-xl bg-white px-3 py-2.5"
                    style={{
                      borderWidth: 1,
                      borderColor: '#E2E8F0',
                    }}
                  >
                    <Icon name="search-line" size={20} color="#a3a3a3" />
                    <TextInput
                      value={search}
                      onChangeText={setSearch}
                      placeholder="Tìm theo tên đề thi..."
                      placeholderTextColor="#94A3B8"
                      className="flex-1 text-sm"
                      style={{ color: '#202244', padding: 0, marginLeft: 8 }}
                      returnKeyType="search"
                    />
                  </View>

                  {/* Tab Bar */}
                  <View
                    className="flex-row rounded-xl bg-white p-1"
                    style={{ borderWidth: 1, borderColor: '#E2E8F0' }}
                  >
                    {HISTORY_TABS.map((tab) => {
                      const isActive = tab.value === activeFilter;
                      return (
                        <Pressable
                          key={tab.value}
                          accessibilityRole="button"
                          onPress={() => setActiveFilter(tab.value)}
                          className="flex-1 items-center rounded-lg py-2.5"
                          style={{
                            backgroundColor: isActive ? '#1A56DB' : 'transparent',
                          }}
                        >
                          <Text
                            className="text-sm font-medium"
                            style={{
                              color: isActive ? '#FFFFFF' : '#64748B',
                            }}
                          >
                            {tab.label}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>

                {/* 3. Phần danh sách lịch sử chi tiết */}
                <View className="mt-2">
                  <View className="mb-3 flex-row items-center justify-between">
                    <Text className="text-base font-bold" style={{ color: '#202244' }}>
                      Chi tiết trắc nghiệm
                    </Text>
                    {filtered.length > 0 && (
                      <Text className="text-sm" style={{ color: '#94A3B8' }}>
                        (
                        {filtered.length}
                        )
                      </Text>
                    )}
                  </View>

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
                        <View
                          className="items-center py-8"
                          style={{
                            backgroundColor: '#FFFFFF',
                            borderRadius: 12,
                            borderWidth: 1,
                            borderColor: '#F1F5F9',
                          }}
                        >
                          <Text className="text-sm italic" style={{ color: '#94A3B8' }}>
                            {search || activeFilter !== 'all'
                              ? 'Không tìm thấy lịch sử phù hợp'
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
