import { useLocalSearchParams, useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';

import { FocusAwareStatusBar, Text, View } from '@/components/ui';

import { ScreenHeader } from './components/shared/screen-header';
import { ExamBanner } from './components/trac-nghiem-detail/exam-banner';
import { ExamHistoryEmpty } from './components/trac-nghiem-detail/exam-history-empty';
import { ExamInfoCard } from './components/trac-nghiem-detail/exam-info-card';
import { StartExamButton } from './components/trac-nghiem-detail/start-exam-button';
import { getExamById } from './mock-data';

export function TracNghiemDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const exam = getExamById(id ?? '');

  if (!exam) {
    return (
      <View className="flex-1 items-center justify-center bg-neutral-100">
        <Text className="text-neutral-500">Không tìm thấy đề thi.</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#eef3f8] dark:bg-neutral-900">
      <FocusAwareStatusBar />

      <ScreenHeader
        title="Thông tin trắc nghiệm"
        onBack={() => router.back()}
      />

      <ScrollView
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <ExamBanner
          uri={exam.image ?? `https://picsum.photos/seed/exam-${exam.id}/600/300`}
        />

        <Text className="mx-4 mt-4 text-xl font-bold text-neutral-900 dark:text-white">
          {exam.title}
        </Text>

        <ExamInfoCard
          durationMinutes={exam.durationMinutes}
          questionCount={exam.questionCount}
        />

        <ExamHistoryEmpty />
      </ScrollView>

      <StartExamButton
        onPress={() =>
          router.push({
            pathname: '/lam-bai-kiem-tra/[id]',
            params: { id: exam.id },
          })}
      />
    </View>
  );
}
