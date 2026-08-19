import type { ExamCategoryValue } from '@/lib/exams';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { BackHandler, ScrollView } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ActivityIndicator,
  FocusAwareStatusBar,
  Text,
  View,
} from '@/components/ui';
import colors from '@/components/ui/colors';
import { useSubmitCustomExam } from '@/lib/exams';
import { useQuestionAudioBoard } from '@/lib/questions';

import { NavigateActions } from './components/navigate-actions';
import { QuestionReviewSheet } from './components/question-review-sheet';
import { QuizHeader } from './components/quiz-header';
import { QuizModal } from './components/quiz-modal';
import { QuizQuestionSlide } from './components/quiz-question-slide';
import { SubmitErrorModal } from './components/submit-error-modal';
import { useCustomExamFlow } from './hooks/use-custom-exam-flow';
import { useQuizSession } from './hooks/use-quiz-session';

type ModalType = 'none' | 'incomplete' | 'early' | 'submit' | 'timeup' | 'exit';

/**
 * QuizScreen - mirror UX/UI với mini-app `QuizPage`.
 *
 * Luồng chính:
 * 1. Lấy local session từ storage theo `category`.
 * 2. Render câu hỏi, cho phép đổi đáp án, đổi câu (Prev/Next/Sheet).
 * 3. Tự động lưu session mỗi khi user trả lời / chuyển câu.
 * 4. Khi nộp → gọi API, điều hướng sang ResultScreen.
 */
export function QuizScreen() {
  const params = useLocalSearchParams<{
    category?: string;
    isResume?: string;
  }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const category = (params.category === 'chuyen-mon' ? 'CHUYEN_MON' : 'CO_SO') as ExamCategoryValue;
  const isResume = params.isResume === '1';
  const flow = useCustomExamFlow();
  const submitMutation = useSubmitCustomExam();

  const [modalType, setModalType] = React.useState<ModalType>('none');
  const [showReview, setShowReview] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  const session = useQuizSession({
    category,
    isResume,
    onTimeUp: () => setModalType('timeup'),
  });

  const {
    local,
    answers,
    setAnswers,
    currentIndex,
    timeLeft,
    viewedIds,
    questions,
    totalQuestions,
    isLastQuestion,
    goToQuestion,
    persistSession,
  } = session;

  // Audio slots cho câu hiện tại - mirror `extractAudioSlots` của topics feature.
  // Ưu tiên URL presigned từ BE (đã ký sẵn); nếu không có thì UI không hiện Speaker.
  const currentQuestion = questions[currentIndex];
  const audioSlots = React.useMemo(() => {
    const optionUrls: Record<string, string> = {};
    if (currentQuestion?.optionAudioUrls) {
      for (const [key, url] of Object.entries(currentQuestion.optionAudioUrls)) {
        if (typeof url === 'string' && url.length > 0)
          optionUrls[key.toUpperCase()] = url;
      }
    }
    return {
      questionUrl: currentQuestion?.audioPresignedUrl,
      optionUrls,
    };
  }, [currentQuestion]);

  const {
    playingKey: audioPlayingKey,
    togglePlay: toggleAudio,
  } = useQuestionAudioBoard({ slots: audioSlots });

  // Đẩy về ExamList nếu không tìm thấy session.
  React.useEffect(() => {
    if (!local) {
      router.replace({ pathname: '/exams' as any });
    }
  }, [local, router]);

  // Hardware back → hỏi trước khi thoát.
  React.useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setModalType('exit');
      return true;
    });
    return () => sub.remove();
  }, []);

  const submitRef = React.useRef<() => Promise<void>>(async () => {});
  submitRef.current = async () => {
    if (!local)
      return;
    setIsSubmitting(true);
    setModalType('none');
    try {
      const startedAt = new Date(local.startedAt).toISOString();
      const timeTakenSeconds = Math.max(1, (local.exam.durationSeconds ?? 0) - timeLeft);

      const userAnswers = questions.map(q => ({
        questionId: q.id,
        chosenOption: answers[q.id] ?? '',
        displayOrder: q.displayOrder,
      }));

      const questionOrder = questions.map(q => q.id);

      // BE SubmitCustomExamDto chỉ chấp nhận: name?, category, timeTakenSeconds,
      // questionOrder, userAnswers[], startedAt?. correctCount/totalQuestions/submittedAt
      // bị reject bởi class-validator (whitelist). BE tự tính điểm qua scoreSubmission.
      const payload = {
        category: local.category,
        timeTakenSeconds,
        userAnswers,
        startedAt,
        questionOrder,
      };

      const result = await submitMutation.mutateAsync({
        payload,
        category: local.category,
        lang: local.createdLang,
      });

      await flow.clearLocalExam(local.category === 'CO_SO' ? 'co-so' : 'chuyen-mon');

      router.replace({
        pathname: '/exams/result',
        params: { resultId: result.historyId ?? '' },
      });
    }
    catch (err) {
      console.error('[quiz] submit error', err);
      setIsSubmitting(false);
      const message
        = err instanceof Error && err.message
          ? err.message
          : 'Đã xảy ra lỗi hệ thống, vui lòng thử lại sau.';
      setSubmitError(message);
    }
  };

  // Auto-submit khi hết giờ.
  React.useEffect(() => {
    if (modalType === 'timeup' && local && !isSubmitting) {
      void submitRef.current();
    }
  }, [modalType, local, isSubmitting]);

  if (!local) {
    return (
      <View
        className="flex-1 items-center justify-center"
        style={{ backgroundColor: colors.brand.background }}
      >
        <ActivityIndicator />
      </View>
    );
  }

  const answeredCount = Object.values(answers).filter(a => a && a.length > 0).length;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isFirstQuestion = currentIndex === 0;

  function handleSelectAnswer(qid: string, key: string) {
    if (!local)
      return;
    const nextAnswers = { ...answers, [qid]: key };
    setAnswers(nextAnswers);
    persistSession(nextAnswers, currentIndex, timeLeft);
  }

  function handlePrev() {
    if (currentIndex === 0)
      return;
    const nextIdx = currentIndex - 1;
    goToQuestion(nextIdx);
    persistSession(answers, nextIdx, timeLeft);
  }

  function handleNext() {
    if (isLastQuestion) {
      setModalType('submit');
      return;
    }
    const nextIdx = currentIndex + 1;
    goToQuestion(nextIdx);
    persistSession(answers, nextIdx, timeLeft);
  }

  function handleSelectFromSheet(index: number) {
    goToQuestion(index);
    setShowReview(false);
    persistSession(answers, index, timeLeft);
  }

  function handlePreSubmit() {
    if (answeredCount < totalQuestions) {
      setModalType('incomplete');
      return;
    }
    const totalDuration = local?.exam.durationSeconds ?? 0;
    if (timeLeft > totalDuration * 0.5) {
      setModalType('early');
      return;
    }
    setModalType('submit');
  }

  function handleExit() {
    if (!local)
      return;
    persistSession(answers, currentIndex, timeLeft);
    router.back();
  }

  return (
    <View className="flex-1" style={{ backgroundColor: colors.brand.background }}>
      <FocusAwareStatusBar />

      <QuizHeader
        minutes={minutes}
        seconds={seconds}
        answered={answeredCount}
        total={totalQuestions}
        onSubmit={handlePreSubmit}
      />

      {/* Thanh tiến độ */}
      <View className="h-1 w-full bg-neutral-200 dark:bg-neutral-700">
        <View
          className="h-full"
          style={{
            width: `${totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0}%`,
            backgroundColor: colors.brand.primary,
          }}
        />
      </View>

      <ScrollView
        key={currentQuestion?.id ?? 'empty'}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      >
        {currentQuestion && (
          <QuizQuestionSlide
            question={currentQuestion}
            index={currentIndex}
            isActive
            selectedAnswer={answers[currentQuestion.id]}
            onSelectAnswer={handleSelectAnswer}
            isFinished={false}
            audio={{
              questionAudioUrl: audioSlots.questionUrl,
              optionAudioUrls: audioSlots.optionUrls,
              playingKey: audioPlayingKey,
              togglePlay: toggleAudio,
            }}
          />
        )}
      </ScrollView>

      <View
        className="absolute inset-x-0 bottom-0"
        style={{ paddingBottom: insets.bottom + 4 }}
      >
        <NavigateActions
          onPrev={handlePrev}
          onNext={handleNext}
          onReview={() => setShowReview(true)}
          isFirst={isFirstQuestion}
          isLast={isLastQuestion}
        />
      </View>

      <QuestionReviewSheet
        visible={showReview}
        onClose={() => setShowReview(false)}
        questions={questions}
        answers={answers}
        viewedIds={viewedIds}
        currentIndex={currentIndex}
        onSelectQuestion={handleSelectFromSheet}
        isFinished={false}
      />

      <QuizModal
        modalType={modalType}
        onClose={() => setModalType('none')}
        onSubmit={() => void submitRef.current()}
        onConfirmExit={handleExit}
        isSubmitting={isSubmitting}
      />

      <SubmitErrorModal
        visible={submitError !== null}
        message={submitError ?? ''}
        isRetrying={isSubmitting}
        onRetry={() => {
          setSubmitError(null);
          void submitRef.current();
        }}
        onDismiss={() => setSubmitError(null)}
      />

      {isSubmitting && (
        <View
          className="absolute inset-0 items-center justify-center bg-black/40"
          pointerEvents="auto"
        >
          <View className="min-w-[220px] items-center rounded-3xl bg-white px-6 py-5 dark:bg-neutral-800">
            <ActivityIndicator />
            <Text className="mt-2 text-sm font-semibold text-[#202244] dark:text-white">
              Đang nộp bài...
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}
