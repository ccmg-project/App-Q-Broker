import * as React from 'react';

import { Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';
import { ExamCard } from './exam-card';

type ExamItem = {
  id: string;
  name: string;
  questionCount: number;
  durationSeconds: number;
  category: 'CO_SO' | 'CHUYEN_MON';
  isCompleted: boolean;
};

type ExamListProps = {
  exams: ExamItem[];
  onExamClick: (examId: string) => void;
  onExamHover?: (examId: string) => void;
};

/**
 * ExamList - Mirror 100% UI/UX from mini-app
 * Hiển thị danh sách các bài thi
 */
export function ExamList({
  exams,
  onExamClick,
  onExamHover,
}: ExamListProps) {
  if (exams.length === 0) {
    return (
      <View className="py-12 items-center">
        <Text className="text-sm" style={{ color: colors.gray[500] }}>
          Chưa có bài thi nào
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-col gap-3 px-4">
      {exams.map((exam, index) => (
        <ExamCard
          key={exam.id}
          examId={exam.id}
          examName={exam.name}
          questionCount={exam.questionCount}
          durationMinutes={Math.floor(exam.durationSeconds / 60)}
          category={exam.category}
          isCompleted={exam.isCompleted}
          index={index}
          onPress={() => onExamClick(exam.id)}
          onMouseEnter={onExamHover ? () => onExamHover(exam.id) : undefined}
        />
      ))}
    </View>
  );
}
