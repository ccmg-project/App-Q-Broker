import type { ExamCategory } from './types';

import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';

import { FocusAwareStatusBar, View } from '@/components/ui';

import { useExamResult } from './api';
import { CertificateCard } from './components/ket-qua/certificate-card';
import { ResultActions } from './components/ket-qua/result-actions';
import { ScreenHeader } from './components/shared/screen-header';
import { ErrorState, LoadingState } from './components/shared/screen-state';

function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
}

export function KetQuaTracNghiemScreen() {
  // `id` ở màn này là ID bản ghi lịch sử do BE trả về sau khi nộp bài,
  // không phải ID bộ đề.
  const { id, category } = useLocalSearchParams<{
    id: string;
    category: ExamCategory;
  }>();
  const router = useRouter();

  const resultQuery = useExamResult({ variables: { historyId: id ?? '' } });

  if (resultQuery.isPending) {
    return <LoadingState label="Đang tải kết quả…" />;
  }

  if (resultQuery.isError || !resultQuery.data) {
    return <ErrorState error={resultQuery.error} onRetry={resultQuery.refetch} />;
  }

  const result = resultQuery.data;
  const submittedAt = new Date(result.submittedAt);
  const dateStr = `${submittedAt.getDate()}/${submittedAt.getMonth() + 1}/${submittedAt.getFullYear()}`;

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      <ScreenHeader title="Kết quả trắc nghiệm" onBack={() => router.back()} />

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <CertificateCard
          examTitle={result.examName}
          correctCount={result.score}
          totalCount={result.totalQuestions}
          elapsedDisplay={formatDuration(result.durationSeconds)}
          isPassed={result.isPassed}
          dateStr={dateStr}
        />
      </ScrollView>

      <ResultActions
        onRetry={() =>
          // Đề tự luyện đã bị BE xoá sau khi nộp nên không mở lại theo examId
          // được; đưa người dùng về danh sách để tạo đề ngẫu nhiên mới.
          result.isCustom
            ? router.replace('/trac-nghiem')
            : router.replace({
                pathname: '/trac-nghiem/lam-bai-kiem-tra/[id]',
                params: { id: result.examId, category: category ?? 'co-so' },
              })}
        onReview={() =>
          router.push({
            pathname: '/trac-nghiem/xem-lai/[id]',
            params: { id: result.historyId },
          })}
        onShareZalo={() => {
          // TODO: integrate Zalo share SDK
        }}
      />
    </View>
  );
}
