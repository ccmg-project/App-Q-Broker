import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import type { LuyenTapAnswerOption, LuyenTapQuestion } from './types';
import type { Question, QuestionTranslation } from '@/lib/questions';

import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { BackHandler, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';

import {
  toQuestionError,
  usePracticeQuestionsByTopicNumber,
  useQuestionAudioBoard,
} from '@/lib/questions';
import { useTopic } from '@/lib/topics';

import { LuyenTapCompleteModal } from './components/luyen-tap-complete-modal';
import { LuyenTapExitModal } from './components/luyen-tap-exit-modal';
import { LuyenTapNavBar } from './components/luyen-tap-nav-bar';
import { LuyenTapOverviewModalWithRef as LuyenTapOverviewModal } from './components/luyen-tap-overview-modal';
import { LuyenTapQuestionCard } from './components/luyen-tap-question-card';

const PRACTICE_LIMIT = 40;

function resolveTranslation(question: Question): QuestionTranslation | undefined {
  const translations = question.translations ?? {};
  return translations.vi ?? Object.values(translations)[0];
}

/**
 * Map domain Question (BE) → local LuyenTapQuestion cho UI hiện tại.
 * - Chỉ lấy bản dịch `vi` (fallback bản đầu tiên) vì app chưa hỗ trợ đa ngôn ngữ.
 * - `correctAnswerId` đã được BE uppercase; so sánh trực tiếp với key đáp án.
 */
function toLuyenTapQuestion(question: Question, index: number): LuyenTapQuestion | null {
  const translation = resolveTranslation(question);
  if (!translation)
    return null;

  const correctKey = String(question.correctAnswerId ?? '').trim().toUpperCase();
  const rawAnswers = Array.isArray(translation.answers) ? translation.answers : [];

  const options: LuyenTapAnswerOption[] = rawAnswers
    .map(ans => ({
      key: String(ans.id ?? '').trim().toUpperCase(),
      text: String(ans.text ?? '').trim(),
    }))
    .filter(opt => opt.key.length > 0);

  if (options.length === 0)
    return null;

  const text = String(translation.content ?? '').trim();
  if (!text)
    return null;

  return {
    id: question.id,
    index,
    text,
    options,
    correctKey,
    explanation: String(translation.explanation ?? '').trim() || undefined,
  };
}

/**
 * Trích các URL audio presigned từ domain Question để truyền vào useQuestionAudioBoard.
 * Bỏ qua các audio bị đánh dấu `audioMissing` (backend đã xác nhận key trỏ tới file đã xoá).
 */
function extractAudioSlots(question: Question | undefined) {
  const slots: { questionUrl?: string; optionUrls: Record<string, string> } = {
    optionUrls: {},
  };
  if (!question)
    return slots;

  const translation = resolveTranslation(question);
  if (!translation)
    return slots;

  if (translation.audioPresignedUrl && !translation.audioMissing) {
    slots.questionUrl = translation.audioPresignedUrl;
  }

  for (const ans of translation.answers) {
    const key = String(ans.id ?? '').trim().toUpperCase();
    if (key && ans.audioPresignedUrl && !ans.audioMissing) {
      slots.optionUrls[key] = ans.audioPresignedUrl;
    }
  }

  return slots;
}

export function LuyenTapTracNghiemScreen() {
  const { id, topicNumber } = useLocalSearchParams<{
    id: string;
    topicNumber?: string;
  }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const numericTopicNumber = React.useMemo(() => {
    const parsed = Number(topicNumber);
    return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : null;
  }, [topicNumber]);

  const topicId = id ?? '';
  const { data: topic } = useTopic(topicId, { enabled: topicId.length > 0 });

  const {
    data: apiQuestions,
    isLoading,
    isError,
    error,
  } = usePracticeQuestionsByTopicNumber(
    { topicNumber: numericTopicNumber ?? 0, limit: PRACTICE_LIMIT },
    { enabled: numericTopicNumber !== null },
  );

  React.useEffect(() => {
    if (isError)
      console.error('[luyen-tap-trac-nghiem] load questions failed', toQuestionError(error));
  }, [isError, error]);

  const questions = React.useMemo<LuyenTapQuestion[]>(() => {
    if (!apiQuestions)
      return [];
    const mapped: LuyenTapQuestion[] = [];
    apiQuestions.forEach((q, idx) => {
      const item = toLuyenTapQuestion(q, idx + 1);
      if (item)
        mapped.push(item);
    });
    return mapped;
  }, [apiQuestions]);

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [bookmarks, setBookmarks] = React.useState<Set<string>>(() => new Set());
  const [viewedIndices, setViewedIndices] = React.useState<Set<number>>(() => new Set([0]));
  const [showExitModal, setShowExitModal] = React.useState(false);
  const [showCompleteModal, setShowCompleteModal] = React.useState(false);

  const overviewRef = React.useRef<BottomSheetModal>(null);

  const currentQuestion = questions[currentIndex];
  const total = questions.length;
  const courseTitle
    = topic?.topicName
      ?? (numericTopicNumber !== null ? `Chuyên đề ${numericTopicNumber}` : 'Luyện tập');

  const audioSlots = React.useMemo(
    () => extractAudioSlots(apiQuestions?.[currentIndex]),
    [apiQuestions, currentIndex],
  );

  const {
    playingKey: audioPlayingKey,
    togglePlay: toggleAudio,
  } = useQuestionAudioBoard({
    slots: audioSlots,
  });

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

  if (numericTopicNumber === null) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-neutral-500">Không tìm thấy số chuyên đề.</Text>
      </View>
    );
  }

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-neutral-500">Đang tải câu hỏi...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View className="flex-1 items-center justify-center px-4">
        <Text className="text-center text-base font-semibold text-neutral-700 dark:text-neutral-200">
          Không tải được danh sách câu hỏi
        </Text>
        <Text className="mt-1 text-center text-sm text-neutral-500">
          Vui lòng thử lại sau.
        </Text>
      </View>
    );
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
          audio={{
            questionAudioUrl: audioSlots.questionUrl,
            optionAudioUrls: audioSlots.optionUrls,
            playingKey: audioPlayingKey,
            togglePlay: toggleAudio,
          }}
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
