import type { ExamHistory } from './types';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';

import { ScrollView } from 'react-native';

import { FocusAwareStatusBar, Text, View } from '@/components/ui';
import { ExamBanner } from './components/exam-detail/exam-banner';
import { ExamDetailActions } from './components/exam-detail/exam-detail-actions';
import { ExamHistoryEmpty } from './components/exam-detail/exam-history-empty';
import { ExamHistoryList } from './components/exam-detail/exam-history-list';
import { ExamInfoCard } from './components/exam-detail/exam-info-card';
import { ResumeBanner } from './components/exam-detail/resume-banner';
import { ScreenHeader } from './components/shared/screen-header';
import { getExamById, getHistoryByExamId } from './mock-data';
import { clearExamProgress, getExamProgress, getStoredHistory } from './storage';

export function ExamDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const exam = getExamById(id ?? '');

  const [hasProgress, setHasProgress] = React.useState(false);
  const [history, setHistory] = React.useState<ExamHistory[]>([]);

  // Cập nhật trạng thái "đang làm dở" + lịch sử mỗi khi màn hình được focus lại
  // (ví dụ: sau khi người dùng thoát hoặc vừa hoàn thành một lượt làm bài).
  useFocusEffect(
    React.useCallback(() => {
      setHasProgress(!!getExamProgress(id ?? ''));
      // Lượt đã hoàn thành (lưu cục bộ, mới nhất ở đầu) + dữ liệu seed mẫu.
      setHistory([...getStoredHistory(id ?? ''), ...getHistoryByExamId(id ?? '')]);
    }, [id]),
  );

  if (!exam) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-neutral-500">Không tìm thấy đề thi.</Text>
      </View>
    );
  }

  function goToExam(resume: boolean) {
    router.push({
      pathname: '/exams/take-exam/[id]',
      params: resume ? { id: exam!.id, resume: '1' } : { id: exam!.id },
    });
  }

  function handleRestart() {
    clearExamProgress(exam!.id);
    setHasProgress(false);
    goToExam(false);
  }

  function openReview(item: ExamHistory) {
    router.push({
      pathname: '/exams/review/[id]',
      params: {
        id: item.examId,
        answers: JSON.stringify(item.answers ?? {}),
      },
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
