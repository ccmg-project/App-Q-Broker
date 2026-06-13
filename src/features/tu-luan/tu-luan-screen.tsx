import type { QuestionCategory } from './types';
import { useRouter } from 'expo-router';
import * as React from 'react';
import { FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';

import { CategoryTabs } from './components/category-tabs';
import { QuestionCard } from './components/question-card';
import { SearchBar } from './components/search-bar';
import { TU_LUAN_QUESTIONS } from './mock-data';

export function TuLuanScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = React.useState<QuestionCategory>('co-so');
  const [search, setSearch] = React.useState('');

  const filteredQuestions = React.useMemo(() => {
    return TU_LUAN_QUESTIONS.filter((q) => {
      const matchCategory = q.category === activeCategory;
      const matchSearch = search.trim() === ''
        ? true
        : q.text.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [activeCategory, search]);

  return (
    <View className="flex-1 bg-neutral-100 dark:bg-neutral-900">
      <FocusAwareStatusBar />

      {/* Header + Search – cùng 1 block trắng */}
      <View
        className="border-b border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800"
        style={{ paddingTop: insets.top }}
      >
        {/* Title row */}
        <View className="flex-row items-center px-2 pb-3">
          <Pressable onPress={() => router.back()} className="p-2" hitSlop={8}>
            <Text className="text-lg text-neutral-800 dark:text-white">←</Text>
          </Pressable>
          <Text className="flex-1 text-center text-base font-semibold text-neutral-900 dark:text-white">
            Ôn thi tự luận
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

        {/* Search bar – bên trong header, cùng nền trắng */}
        <View className="pb-4">
          <SearchBar value={search} onChangeText={setSearch} />
        </View>
      </View>

      {/* Category tabs */}
      <CategoryTabs active={activeCategory} onChange={setActiveCategory} />

      <FlatList
        data={filteredQuestions}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <QuestionCard
            item={item}
            onPress={() =>
              router.push({
                pathname: '/tu-luan-chi-tiet/[id]',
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
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
