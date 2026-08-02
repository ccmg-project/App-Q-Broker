import type { EssaysQuestion, QuestionCategory } from './types';
import { useRouter } from 'expo-router';
import * as React from 'react';
import { FlatList } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';

import { useEssays } from '@/lib/essays';
import { CategoryTabs } from './components/category-tabs';
import { QuestionCard } from './components/question-card';
import { SearchBar } from './components/search-bar';
import {

  QUESTION_CATEGORIES,

  toApiCategory,
  toEssaysQuestions,
} from './types';

export function EssaysScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = React.useState<QuestionCategory>('co-so');
  const [search, setSearch] = React.useState('');

  // Chuẩn hoá input trước khi đẩy xuống API để tránh spam request khi user gõ.
  const trimmedSearch = search.trim();
  const apiCategory = toApiCategory(activeCategory);

  // Chỉ gửi search param khi đủ dài - BE text-index tốn resource, tránh call rỗng.
  const apiQuery = React.useMemo(
    () =>
      trimmedSearch.length > 0
        ? { category: apiCategory, search: trimmedSearch }
        : { category: apiCategory },
    [apiCategory, trimmedSearch],
  );

  const { data, isLoading, isError } = useEssays(apiQuery);

  // Map domain Essay → EssaysQuestion để components không phụ thuộc BE.
  const questions = React.useMemo<EssaysQuestion[]>(
    () => (data ? toEssaysQuestions(data) : []),
    [data],
  );

  // Filter client-side theo activeCategory để tận dụng cache list khi user đổi tab
  // mà không cần gọi lại API (BE đã trả đúng category).
  const filteredQuestions = React.useMemo(() => {
    if (questions.length === 0)
      return [];
    return questions.filter(q => q.category === activeCategory);
  }, [activeCategory, questions]);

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
        categories={QUESTION_CATEGORIES}
        onChange={setActiveCategory}
      />

      <FlatList
        data={filteredQuestions}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <QuestionCard
            item={item}
            onPress={() =>
              router.push({
                pathname: '/essays/detail/[id]',
                params: {
                  id: item.id,
                  category: activeCategory,
                },
              })}
          />
        )}
        ListEmptyComponent={(
          <View className="mt-16 items-center">
            <Text className="text-sm text-neutral-400">
              {isLoading
                ? 'Đang tải câu hỏi...'
                : isError
                  ? 'Không thể tải câu hỏi, vui lòng thử lại.'
                  : 'Không tìm thấy câu hỏi'}
            </Text>
          </View>
        )}
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
