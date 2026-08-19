/**
 * HistoryDetailScreen - xem lại chi tiết một lần thi.
 *
 * UI/UI mới (2026-08-19):
 * - Câu hỏi + đáp án dùng `HistoryQuestionSlide` riêng cho màn History (read-only).
 * - Đáp án đúng hiển thị viền nét đứt xanh, đáp án sai viền đặc đỏ.
 * - Toggle "Giải thích" mở rộng khối GIẢI THÍCH CHI TIẾT bên dưới câu hỏi.
 * - Vẫn dùng `QuestionReviewSheet` + `NavigateActions` của exams để điều hướng.
 */

import type { ExamHistoryDetailData } from '@/lib/exams';

import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import {
  ActivityIndicator,
  Pressable,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FocusAwareStatusBar } from '@/components/ui';
import colors from '@/components/ui/colors';
import { Chevron } from '@/components/ui/icons';
import { NavigateActions } from '@/features/exams/components/navigate-actions';

import { QuestionReviewSheet } from '@/features/exams/components/question-review-sheet';
import { useExamHistoryDetail } from '@/lib/exams';
import { HistoryQuestionSlide } from './components/history-question-slide';
import { toHistoryDetail } from './types';

export function HistoryDetailScreen() {
  const params = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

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
      <BodyContent data={data} onBack={() => router.back()} />
    </View>
  );
}

function BodyContent({
  data,
  onBack,
}: {
  data: ExamHistoryDetailData;
  onBack: () => void;
}) {
  const insets = useSafeAreaInsets();

  const view = React.useMemo(
    () => toHistoryDetail(data, 'Đề thi trắc nghiệm'),
    [data],
  );

  const answersMap = React.useMemo(() => {
    const map: Record<string, string> = {};
    view.questions.forEach((q) => {
      if (q.chosenOption) {
        map[q.questionId] = q.chosenOption;
      }
    });
    return map;
  }, [view.questions]);

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [showReview, setShowReview] = React.useState(false);

  // HistoryQuestionSlide cần full ExamHistoryDetailQuestion (có audioPresignedUrl/displayOrder),
  // truy cập trực tiếp từ `data.details` thay vì qua adapter `HistoryQuestion`.
  const currentQuestion = data.details[currentIndex];

  const total = view.questions.length || data.details.length;

  function handlePrev() {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  }

  function handleNext() {
    if (currentIndex < total - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  }

  function handleSelectFromSheet(index: number) {
    setCurrentIndex(index);
    setShowReview(false);
  }

  // QuestionReviewSheet cần list ExamQuestion (A/B/C/D map); build lightweight version từ history data.
  const reviewQuestions = React.useMemo(
    () =>
      view.questions.map((q) => {
        const sortedOptions = [...q.options].sort((a, b) =>
          a.key.localeCompare(b.key),
        );
        const answers = { A: '', B: '', C: '', D: '' };
        sortedOptions.forEach((opt, idx) => {
          const key = String.fromCharCode(65 + idx) as keyof typeof answers;
          if (key in answers) {
            answers[key] = opt.text;
          }
        });
        return {
          id: q.questionId,
          content: q.content,
          answers,
          correctIndex: q.options.find(o => o.isCorrect)?.key ?? 'A',
          explanation: q.explanation,
          displayOrder: q.options.map(o => o.key),
        };
      }),
    [view.questions],
  );

  return (
    <>
      {/* Header */}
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

      {/* Question + explanation */}
      {/* key thay đổi để re-mount khi chuyển câu (reset toggle state + audio) */}
      {currentQuestion && (
        <HistoryQuestionSlide
          key={currentQuestion.questionId}
          question={currentQuestion}
          index={currentIndex}
        />
      )}

      {/* Bottom Navigation */}
      <View
        className="absolute inset-x-0 bottom-0"
        style={{ paddingBottom: insets.bottom + 4 }}
      >
        <NavigateActions
          onPrev={handlePrev}
          onNext={handleNext}
          onReview={() => setShowReview(true)}
          isFirst={currentIndex === 0}
          isLast={currentIndex === total - 1}
        />
      </View>

      {/* Question Review Sheet */}
      <QuestionReviewSheet
        visible={showReview}
        onClose={() => setShowReview(false)}
        questions={reviewQuestions}
        answers={answersMap}
        viewedIds={{}}
        currentIndex={currentIndex}
        onSelectQuestion={handleSelectFromSheet}
        isFinished={true}
      />
    </>
  );
}
