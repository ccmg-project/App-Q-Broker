import type { BottomSheetModal } from '@gorhom/bottom-sheet';

import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { BackHandler, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';

import { LuyenTapCompleteModal } from './components/luyen-tap-complete-modal';
import { LuyenTapExitModal } from './components/luyen-tap-exit-modal';
import { LuyenTapNavBar } from './components/luyen-tap-nav-bar';
import { LuyenTapOverviewModalWithRef as LuyenTapOverviewModal } from './components/luyen-tap-overview-modal';
import { LuyenTapQuestionCard } from './components/luyen-tap-question-card';
import { COURSES, getQuestionsForChuyenDe } from './mock-data';

export function LuyenTapTracNghiemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const course = COURSES.find(c => c.id === id);
  const questions = React.useMemo(() => getQuestionsForChuyenDe(id ?? ''), [id]);

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [bookmarks, setBookmarks] = React.useState<Set<string>>(() => new Set());
  const [viewedIndices, setViewedIndices] = React.useState<Set<number>>(() => new Set([0]));
  const [showExitModal, setShowExitModal] = React.useState(false);
  const [showCompleteModal, setShowCompleteModal] = React.useState(false);

  const overviewRef = React.useRef<BottomSheetModal>(null);

  const currentQuestion = questions[currentIndex];
  const total = questions.length;
  const courseTitle = course ? `Chuyên đề ${course.id}` : 'Luyện tập';

  React.useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setShowExitModal(true);
      return true;
    });
    return () => sub.remove();
  }, []);

  function goToIndex(index: number) {
    setCurrentIndex(index);
    setViewedIndices((prev) => {
      if (prev.has(index))
        return prev;
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  }

  function selectAnswer(key: string) {
    if (!currentQuestion)
      return;
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: key }));
  }

  function toggleBookmark() {
    if (!currentQuestion)
      return;
    setBookmarks((prev) => {
      const next = new Set(prev);
      const qId = currentQuestion.id;
      if (next.has(qId)) {
        next.delete(qId);
        return next;
      }
      next.add(qId);
      return next;
    });
  }

  function handleNavigateFromOverview(index: number) {
    overviewRef.current?.dismiss();
    goToIndex(index);
  }

  function handleBack() {
    setShowExitModal(true);
  }

  function handleConfirmExit() {
    setShowExitModal(false);
    router.back();
  }

  function handleNext() {
    if (currentIndex === total - 1) {
      setShowCompleteModal(true);
      return;
    }
    goToIndex(currentIndex + 1);
  }

  if (!currentQuestion) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-neutral-500">Không tìm thấy câu hỏi.</Text>
      </View>
    );
  }

  const isBookmarked = bookmarks.has(currentQuestion.id);

  return (
    <View className="flex-1 bg-[#eef3f8] dark:bg-neutral-900">
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="border-b border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800"
        style={{ paddingTop: insets.top }}
      >
        <View className="flex-row items-center px-2 pt-1 pb-2">
          <Pressable onPress={handleBack} className="p-2" hitSlop={8}>
            <Text className="text-lg text-neutral-800 dark:text-white">←</Text>
          </Pressable>
          <View className="flex-1 items-center">
            <Text className="text-base font-semibold text-neutral-900 dark:text-white">
              {courseTitle}
            </Text>
            <Text className="text-xs font-medium tracking-widest text-neutral-400 uppercase">
              {`CÂU HỎI ${currentIndex + 1}/${total}`}
            </Text>
          </View>
          <View className="flex-row items-center">
            <Pressable className="p-2" hitSlop={8}>
              <Text className="text-sm text-neutral-600 dark:text-neutral-300">•••</Text>
            </Pressable>
            <Pressable onPress={handleBack} className="p-2" hitSlop={8}>
              <Text className="text-base text-neutral-600 dark:text-neutral-300">✕</Text>
            </Pressable>
          </View>
        </View>
      </View>

      <ScrollView
        key={currentQuestion.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <LuyenTapQuestionCard
          question={currentQuestion}
          selectedKey={answers[currentQuestion.id]}
          onSelect={selectAnswer}
        />
      </ScrollView>

      <LuyenTapNavBar
        currentIndex={currentIndex}
        onPrev={() => goToIndex(currentIndex - 1)}
        onNext={handleNext}
        onToggleList={() => overviewRef.current?.present()}
        bookmarked={isBookmarked}
        onBookmark={toggleBookmark}
      />

      <LuyenTapOverviewModal
        ref={overviewRef}
        questions={questions}
        answers={answers}
        viewedIndices={viewedIndices}
        bookmarks={bookmarks}
        onNavigateTo={handleNavigateFromOverview}
      />

      <LuyenTapExitModal
        visible={showExitModal}
        onCancel={() => setShowExitModal(false)}
        onConfirm={handleConfirmExit}
      />

      <LuyenTapCompleteModal
        visible={showCompleteModal}
        onConfirm={() => {
          setShowCompleteModal(false);
          router.back();
        }}
      />
    </View>
  );
}
