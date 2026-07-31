import type { ExamCategory, ExamHistory } from './types';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';

import { ScrollView } from 'react-native';

import { FocusAwareStatusBar, Text, View } from '@/components/ui';
import { useExam, useExamHistory } from './api';
import { ScreenHeader } from './components/shared/screen-header';
import { ErrorState, LoadingState } from './components/shared/screen-state';
import { ExamBanner } from './components/trac-nghiem-detail/exam-banner';
import { ExamDetailActions } from './components/trac-nghiem-detail/exam-detail-actions';
import { ExamHistoryEmpty } from './components/trac-nghiem-detail/exam-history-empty';
import { ExamHistoryList } from './components/trac-nghiem-detail/exam-history-list';
import { ExamInfoCard } from './components/trac-nghiem-detail/exam-info-card';
import { ResumeBanner } from './components/trac-nghiem-detail/resume-banner';
import { clearExamProgress, getExamProgress } from './storage';

export function TracNghiemDetailScreen() {
  const { id, category } = useLocalSearchParams<{
    id: string;
    category: ExamCategory;
  }>();
  const router = useRouter();

  const examId = id ?? '';
  const examCategory = category ?? 'co-so';

  const examQuery = useExam({ variables: { category: examCategory, examId } });
  const historyQuery = useExamHistory({ variables: { examId } });
  const refetchHistory = historyQuery.refetch;

  const [hasProgress, setHasProgress] = React.useState(false);

  // Cập nhật trạng thái "đang làm dở" + lịch sử mỗi khi màn hình được focus lại
  // (ví dụ: sau khi người dùng thoát hoặc vừa hoàn thành một lượt làm bài).
  useFocusEffect(
    React.useCallback(() => {
      setHasProgress(!!getExamProgress(examId));
      refetchHistory();
    }, [examId, refetchHistory]),
  );

  if (examQuery.isPending) {
    return <LoadingState label="Đang tải thông tin đề…" />;
  }

  if (examQuery.isError || !examQuery.data) {
    return (
      <ErrorState error={examQuery.error} onRetry={examQuery.refetch} />
    );
  }

  const exam = examQuery.data;
  const history = historyQuery.data ?? [];

  function goToExam(resume: boolean) {
    router.push({
      pathname: '/trac-nghiem/lam-bai-kiem-tra/[id]',
      params: resume
        ? { id: examId, category: examCategory, resume: '1' }
        : { id: examId, category: examCategory },
    });
  }

  function handleRestart() {
    clearExamProgress(examId);
    setHasProgress(false);
    goToExam(false);
  }

  function openReview(item: ExamHistory) {
    router.push({
      pathname: '/trac-nghiem/xem-lai/[id]',
      params: { id: item.id },
    });
  }

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      <ScreenHeader
        title="Thông tin trắc nghiệm"
        onBack={() => router.back()}
      />

      <ScrollView
        contentContainerStyle={{ paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
      >
        <ExamBanner
          uri={exam.image ?? `https://picsum.photos/seed/exam-${exam.id}/600/300`}
        />

        {hasProgress && <ResumeBanner />}

        <Text className="mx-4 mt-4 text-xl font-bold">
          {exam.title}
        </Text>

        <ExamInfoCard
          durationMinutes={exam.durationMinutes}
          questionCount={exam.questionCount}
        />

        {history.length > 0
          ? <ExamHistoryList history={history} onPressItem={openReview} />
          : <ExamHistoryEmpty />}
      </ScrollView>

      <ExamDetailActions
        hasProgress={hasProgress}
        onStart={() => goToExam(false)}
        onResume={() => goToExam(true)}
        onRestart={handleRestart}
      />
    </View>
  );
}
