import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';

import { FocusAwareStatusBar, Text, View } from '@/components/ui';

import { CertificateCard } from './components/ket-qua/certificate-card';
import { ResultActions } from './components/ket-qua/result-actions';
import { ScreenHeader } from './components/shared/screen-header';
import { getExamById, getQuestionsByExamId } from './mock-data';

export function KetQuaTracNghiemScreen() {
  const { id, answers: answersParam, elapsed } = useLocalSearchParams<{
    id: string;
    answers: string;
    elapsed: string;
  }>();
  const router = useRouter();

  const exam = getExamById(id ?? '');
  const questions = React.useMemo(() => getQuestionsByExamId(id ?? ''), [id]);

  const answers: Record<string, string> = React.useMemo(() => {
    try {
      return JSON.parse(answersParam ?? '{}');
    }
    catch {
      return {};
    }
  }, [answersParam]);

  const elapsedSeconds = Number(elapsed ?? 0);
  const correctCount = questions.filter(q => answers[q.id] === q.correctKey).length;
  const totalCount = questions.length;
  const isPassed = correctCount / totalCount >= 0.6;

  const elapsedMm = Math.floor(elapsedSeconds / 60);
  const elapsedSs = elapsedSeconds % 60;
  const elapsedDisplay = `${String(elapsedMm).padStart(2, '0')}:${String(elapsedSs).padStart(2, '0')}`;

  const today = new Date();
  const dateStr = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`;

  if (!exam) {
    return (
      <View className="flex-1 items-center justify-center bg-[#eef3f8]">
        <Text className="text-neutral-500">Không tìm thấy đề thi.</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#f5f5f5] dark:bg-neutral-900">
      <FocusAwareStatusBar />

      <ScreenHeader title="Kết quả trắc nghiệm" onBack={() => router.back()} />

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <CertificateCard
          examTitle={exam.title}
          correctCount={correctCount}
          totalCount={totalCount}
          elapsedDisplay={elapsedDisplay}
          isPassed={isPassed}
          dateStr={dateStr}
        />
      </ScrollView>

      <ResultActions
        onRetry={() =>
          router.replace({ pathname: '/lam-bai-kiem-tra/[id]', params: { id: exam.id } })}
        onReview={() =>
          router.push({
            pathname: '/chi-tiet-trac-nghiem/[id]',
            params: { id: exam.id, answers: answersParam ?? '{}' },
          })}
        onShareZalo={() => {
          // TODO: integrate Zalo share SDK
        }}
      />
    </View>
  );
}
