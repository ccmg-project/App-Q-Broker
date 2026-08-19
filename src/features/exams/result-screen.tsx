import type { ExamResult } from '@/lib/exams';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';
import { colors } from '@/components/ui/colors';
import { PASS_THRESHOLD_PERCENTAGE, useExamHistoryDetail } from '@/lib/exams';

import { ResultActions } from './components/result-actions';
import { ShareCard } from './components/share-card';
import { ShareCardSkeleton } from './components/share-card-skeleton';
import { useCurrentTier } from './hooks/use-current-tier';

/**
 * ResultScreen - mirror UX `ResultPage` mini-app.
 *
 * - Nhận `resultId` từ params → fetch chi tiết lịch sử.
 * - Hiển thị ShareCard + các action (xem lịch sử, làm lại, chia sẻ).
 * - Sau khi mount → sync ranking profile (hook tự refresh, không cần xử lý tại đây).
 */
export function ResultScreen() {
  const params = useLocalSearchParams<{ resultId?: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [isCardReady, setIsCardReady] = React.useState(false);
  const userTier = useCurrentTier();

  const resultId = params.resultId ?? '';
  const {
    data: historyDetail,
    isLoading,
    isError,
  } = useExamHistoryDetail(resultId, {
    enabled: resultId.length > 0,
  });

  // Delay hiển thị ShareCard để chuyển trang mượt.
  React.useEffect(() => {
    const id = setTimeout(setIsCardReady, 350, true);
    return () => clearTimeout(id);
  }, []);

  if (!resultId || (isLoading && !historyDetail)) {
    return (
      <View
        className="flex-1 items-center justify-center"
        style={{ backgroundColor: colors.brand.background }}
      >
        <FocusAwareStatusBar />
        <Text className="text-sm text-neutral-500">Đang tải kết quả...</Text>
      </View>
    );
  }

  if (isError || !historyDetail) {
    return (
      <View
        className="flex-1 items-center justify-center px-6"
        style={{ backgroundColor: colors.brand.background }}
      >
        <FocusAwareStatusBar />
        <Text className="text-center text-sm text-neutral-500">
          Không thể tải kết quả. Vui lòng thử lại.
        </Text>
        <Pressable
          onPress={() => router.replace({ pathname: '/exams' as any })}
          className="mt-4 items-center rounded-2xl px-6 py-3"
          style={{ backgroundColor: colors.brand.primary }}
          hitSlop={8}
        >
          <Text className="text-sm font-semibold text-white">Quay lại</Text>
        </Pressable>
      </View>
    );
  }

  const totalQuestions
    = historyDetail.totalQuestions ?? historyDetail.details.length;
  const correctCount = historyDetail.correctQuestions;
  const percentage
    = totalQuestions > 0
      ? Math.round((correctCount / totalQuestions) * 100)
      : historyDetail.score;
  const passed = percentage >= PASS_THRESHOLD_PERCENTAGE;

  const result: ExamResult = {
    examId: historyDetail.examId,
    examName: 'Bài thi sát hạch',
    historyId: historyDetail._id,
    score: historyDetail.score,
    totalQuestions,
    percentage,
    correctCount,
    correctQuestions: correctCount,
    timeTakenSeconds: 0,
    answers: [],
  };

  return (
    <View
      className="flex-1"
      style={{ backgroundColor: colors.brand.background }}
    >
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="flex-row items-center bg-white px-2 dark:bg-neutral-800"
        style={{ paddingTop: insets.top + 4, paddingBottom: 12 }}
      >
        <Pressable
          onPress={() => router.replace({ pathname: '/exams' as any })}
          className="p-2"
          hitSlop={8}
        >
          <Text className="text-lg text-neutral-800 dark:text-white">←</Text>
        </Pressable>
        <Text className="flex-1 text-center text-lg font-bold text-[#202244] dark:text-white">
          Kết quả
        </Text>
        <View className="size-10" />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* ShareCard preview wrapper */}
        <View className="mt-4 items-center">
          <View
            className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-md dark:border-neutral-700"
            style={{ width: 360, height: 540 }}
          >
            {!isCardReady && <ShareCardSkeleton isPassed={passed} />}
            {isCardReady && (
              <ShareCard
                userName="Người dùng"
                userAvatar=""
                examName={result.examName ?? 'Bài thi trắc nghiệm'}
                score={correctCount}
                totalQuestions={totalQuestions}
                percentage={percentage}
                date={new Date().toLocaleDateString('vi-VN')}
                timeString="00:00"
                userTier={userTier ?? 'Đồng I'}
              />
            )}
          </View>
        </View>

        <ResultActions
          passed={passed}
          onRetry={() => router.replace({ pathname: '/exams' as any })}
          onViewHistory={() => {
            router.replace({
              pathname: `/history/detail/${resultId}` as any,
            });
          }}
          onShareFeed={() => {
            // Stub: chưa có Zalo share provider - mở snackbar đơn giản.
            // TODO: integrate với image service như mini-app khi Zalo SDK sẵn sàng.
            console.log('[result] share feed', result.historyId);
          }}
        />
      </ScrollView>
    </View>
  );
}
