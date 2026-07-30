import type { QuestionCategory } from './types';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useUniwind } from 'uniwind';

import {
  ActivityIndicator,
  colors,
  FocusAwareStatusBar,
  Pressable,
  Text,
  View,
} from '@/components/ui';
import { Chevron } from '@/components/ui/icons';

import { useEssay, useEssays } from './api';
import { HintSection } from './components/hint-section';
import { QuestionDetailCard } from './components/question-detail-card';
import { QuestionNavBar } from './components/question-nav-bar';

export function ChiTietTuLuanScreen() {
  const { id, category } = useLocalSearchParams<{ id: string; category: QuestionCategory }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { theme } = useUniwind();
  const iconColor = theme === 'dark' ? colors.neutral[300] : colors.neutral[600];

  const activeCategory = category ?? 'co-so';

  const listQuery = useEssays({ variables: { category: activeCategory, search: '' } });
  const questions = listQuery.data ?? [];

  const [currentId, setCurrentId] = React.useState(id);
  const currentIndex = questions.findIndex(question => question.id === currentId);
  const listItem = currentIndex >= 0 ? questions[currentIndex] : undefined;

  const detailQuery = useEssay({ variables: { id: currentId } });

  const currentQuestion = React.useMemo(() => {
    if (!listItem) {
      return undefined;
    }

    return detailQuery.data
      ? { ...detailQuery.data, order: listItem.order }
      : listItem;
  }, [detailQuery.data, listItem]);

  const header = (
    <View
      className="flex-row items-center border-b border-neutral-200 bg-white px-2 dark:border-neutral-700 dark:bg-neutral-800"
      style={{ paddingTop: insets.top, paddingBottom: 12 }}
    >
      <Pressable
        onPress={() => router.back()}
        hitSlop={8}
        className="size-10 items-center justify-center"
      >
        <Chevron left color={iconColor} width={26} height={26} />
      </Pressable>
      <View className="flex-1 items-center">
        <Text className="text-base font-semibold text-neutral-900 dark:text-white">
          Chi tiết câu hỏi
        </Text>
        {currentIndex >= 0 && (
          <Text className="text-xs text-neutral-400 dark:text-neutral-500">
            CÂU
            {' '}
            {currentIndex + 1}
            {' '}
            /
            {' '}
            {questions.length}
          </Text>
        )}
      </View>
      {/* Khoảng trống cân với nút back để tiêu đề căn giữa thật sự */}
      <View className="size-10" />
    </View>
  );

  if (listQuery.isPending) {
    return (
      <View className="flex-1">
        <FocusAwareStatusBar />
        {header}
        <View className="mt-16 items-center">
          <ActivityIndicator color="#4a7eab" />
        </View>
      </View>
    );
  }

  if (!currentQuestion) {
    return (
      <View className="flex-1">
        <FocusAwareStatusBar />
        {header}
        <View className="flex-1 items-center justify-center">
          <Text className="text-neutral-500">Không tìm thấy câu hỏi.</Text>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      {header}

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Question */}
        <QuestionDetailCard question={currentQuestion} />

        {/* Hints */}
        {currentQuestion.hints.length > 0 && (
          <View className="mt-4">
            <HintSection hints={currentQuestion.hints} />
          </View>
        )}
      </ScrollView>

      <QuestionNavBar
        currentIndex={currentIndex}
        total={questions.length}
        onPrev={() => setCurrentId(questions[currentIndex - 1].id)}
        onNext={() => setCurrentId(questions[currentIndex + 1].id)}
      />
    </View>
  );
}
