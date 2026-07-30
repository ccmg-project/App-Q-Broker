import type { QuestionCategory } from './types';
import { useRouter } from 'expo-router';
import * as React from 'react';
import { FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PoweredByFooter } from '@/components/powered-by-footer';
import {
  ActivityIndicator,
  FocusAwareStatusBar,
  Pressable,
  Text,
  View,
} from '@/components/ui';
import { useDebouncedValue } from '@/lib/hooks';

import { useEssayCategories, useEssays } from './api';
import { CategoryTabs } from './components/category-tabs';
import { QuestionCard } from './components/question-card';
import { SearchBar } from './components/search-bar';

export function TuLuanScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = React.useState<QuestionCategory>('co-so');
  const [search, setSearch] = React.useState('');

  const debouncedSearch = useDebouncedValue(search, 400);

  const categoriesQuery = useEssayCategories();
  const questionsQuery = useEssays({
    variables: { category: activeCategory, search: debouncedSearch },
    placeholderData: previous => previous,
  });

  const questions = questionsQuery.data ?? [];

  const renderContent = () => {
    if (questionsQuery.isPending) {
      return (
        <View className="mt-16 items-center">
          <ActivityIndicator color="#4a7eab" />
        </View>
      );
    }

    if (questionsQuery.isError) {
      return (
        <View className="mt-16 items-center px-8">
          <Text className="text-center text-sm text-neutral-500 dark:text-neutral-400">
            Không tải được danh sách câu hỏi.
          </Text>
          <Pressable
            onPress={() => questionsQuery.refetch()}
            className="mt-4 rounded-xl bg-[#4a7eab] px-5 py-2.5"
          >
            <Text className="text-sm font-semibold text-white">Thử lại</Text>
          </Pressable>
        </View>
      );
    }

    return (
      <FlatList
        data={questions}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <QuestionCard
            item={item}
            onPress={() =>
              router.push({
                pathname: '/tu-luan/chi-tiet/[id]',
                params: {
                  id: item.id,
                  category: activeCategory,
                },
              })}
          />
        )}
        ListEmptyComponent={(
          <View className="mt-16 items-center">
            <Text className="text-sm text-neutral-400">Không tìm thấy câu hỏi</Text>
          </View>
        )}
        ListFooterComponent={
          questions.length > 0
            ? <PoweredByFooter className="items-center pt-6 pb-2" />
            : null
        }
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        refreshing={questionsQuery.isRefetching}
        onRefresh={questionsQuery.refetch}
      />
    );
  };

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      <View
        className="bg-white dark:bg-neutral-800"
        style={{ paddingTop: insets.top }}
      >
        {/* Title row */}
        <View className="flex-row items-center px-2 pb-3">
          <Pressable onPress={() => router.back()} className="p-2" hitSlop={8}>
            <Text className="text-2xl text-neutral-800 dark:text-white">←</Text>
          </Pressable>
          <Text className="flex-1 text-center text-xl font-bold text-neutral-900 dark:text-white">
            Ôn thi tự luận
          </Text>
          <View className="size-10" />
        </View>

        {/* Search bar – bên trong header, cùng nền trắng */}
        <View className="pb-4">
          <SearchBar value={search} onChangeText={setSearch} />
        </View>
      </View>

      {/* Category tabs */}
      <CategoryTabs
        active={activeCategory}
        categories={categoriesQuery.data}
        onChange={setActiveCategory}
      />

      {renderContent()}
    </View>
  );
}
