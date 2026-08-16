import type { ExamHistoryDetailData } from '@/lib/exams';

import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { ActivityIndicator } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FocusAwareStatusBar, Pressable, ScrollView, Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';
import { Chevron } from '@/components/ui/icons';
import { useExamHistoryDetail } from '@/lib/exams';

import { HistoryQuestionCard } from './components/history-question-card';
import { toHistoryDetail, UI_PASS_THRESHOLD } from './types';

/**
 * HistoryDetailScreen - xem lại chi tiết một lần thi.
 *
 * - Nhận `id` từ URL → gọi BE `/v1/exams/history/:id`.
 * - Hiển thị header với tỉ lệ đúng/sai + danh sách câu hỏi với đáp án user chọn và đáp án đúng.
 */
export function HistoryDetailScreen() {
  const params = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const historyId = params.id ?? '';
  const { data, isLoading, isError } = useExamHistoryDetail(historyId, {
    enabled: historyId.length > 0,
  });

  if (!historyId || (isLoading && !data)) {
    return (
      <View
        className="flex-1 items-center justify-center"
        style={{ backgroundColor: colors.brand.background }}
      >
        <FocusAwareStatusBar />
        <ActivityIndicator />
        <Text className="mt-2 text-sm text-neutral-500">Đang tải chi tiết...</Text>
      </View>
    );
  }

  if (isError || !data) {
    return (
      <View
        className="flex-1 items-center justify-center px-6"
        style={{ backgroundColor: colors.brand.background }}
      >
        <FocusAwareStatusBar />
        <Text className="text-center text-sm text-neutral-500">
          Không thể tải chi tiết bài thi. Vui lòng thử lại.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          className="mt-3 rounded-2xl bg-blue-600 px-5 py-2"
          hitSlop={8}
        >
          <Text className="text-sm font-semibold text-white">Quay lại</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1" style={{ backgroundColor: colors.brand.background }}>
      <FocusAwareStatusBar />
      <BodyContent data={data} insetsBottom={insets.bottom} onBack={() => router.back()} />
    </View>
  );
}

function BodyContent({
  data,
  insetsBottom,
  onBack,
}: {
  data: ExamHistoryDetailData;
  insetsBottom: number;
  onBack: () => void;
}) {
  const view = React.useMemo(
    () => toHistoryDetail(data, 'Đề thi trắc nghiệm'),
    [data],
  );
  const passed = view.scorePercent >= UI_PASS_THRESHOLD;
  const passColor = passed ? '#16A34A' : '#DC2626';
  const insets = useSafeAreaInsets();

  return (
    <>
      <View
        className="flex-row items-center border-b border-neutral-200 bg-white px-2 dark:border-neutral-700 dark:bg-neutral-800"
        style={{ paddingTop: insets.top + 4, paddingBottom: 12 }}
      >
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Quay lại"
          className="size-10 items-center justify-center"
          hitSlop={8}
        >
          <Chevron left width={24} height={24} color="#525252" />
        </Pressable>
        <Text className="flex-1 text-center text-base font-semibold text-neutral-900 dark:text-white">
          Chi tiết bài làm
        </Text>
        <View className="size-10" />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: insetsBottom + 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary banner */}
        <View className="mx-4 mt-4 rounded-2xl bg-white p-4 dark:bg-neutral-800">
          <Text className="text-xs font-semibold tracking-widest text-neutral-400 uppercase">
            {view.examName}
          </Text>
          <View className="mt-2 flex-row items-end justify-between">
            <View>
              <Text className="text-3xl font-bold" style={{ color: passColor }}>
                {view.scorePercent}
                %
              </Text>
              <Text className="mt-1 text-xs text-neutral-500">
                {view.correctCount}
                /
                {view.totalQuestions}
                {' '}
                câu đúng
              </Text>
            </View>
            <View
              className="rounded-full px-3 py-1"
              style={{
                backgroundColor: passed ? '#DCFCE7' : '#FEE2E2',
              }}
            >
              <Text
                className="text-xs font-bold"
                style={{ color: passColor }}
              >
                {passed ? 'ĐẠT' : 'CHƯA ĐẠT'}
              </Text>
            </View>
          </View>
        </View>

        {/* Questions list */}
        <View className="mx-4 mt-4">
          {view.questions.map((q, idx) => (
            <HistoryQuestionCard key={q.questionId} question={q} index={idx} />
          ))}
        </View>
      </ScrollView>
    </>
  );
}
