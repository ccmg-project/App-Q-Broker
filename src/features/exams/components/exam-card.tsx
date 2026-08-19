import * as React from 'react';

import { Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';

type ExamCardProps = {
  examId: string;
  examName: string;
  questionCount: number;
  durationMinutes: number;
  category: 'CO_SO' | 'CHUYEN_MON';
  isCompleted: boolean;
  index: number;
  onPress: () => void;
  onMouseEnter?: () => void;
};

/**
 * ExamCard - Mirror 100% UI/UX from mini-app
 * Hiển thị thông tin một bài thi trong danh sách
 */
export function ExamCard({
  examId: _examId,
  examName,
  questionCount,
  durationMinutes,
  category,
  isCompleted,
  index,
  onPress,
  onMouseEnter: _onMouseEnter,
}: ExamCardProps) {
  const categoryColors
    = category === 'CO_SO'
      ? colors.brand.categories.co_so
      : colors.brand.categories.professional;

  const statusColors = isCompleted
    ? colors.brand.status.completed
    : colors.brand.status.notStarted;

  return (
    <View
      className="relative flex-row items-center gap-3 overflow-hidden rounded-xl p-4"
      style={{
        backgroundColor: colors.background.primary,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
      }}
      onTouchEnd={onPress}
    >
      {/* Exam Number */}
      <View
        className="items-center justify-center"
        style={{
          width: 48,
          height: 48,
          backgroundColor: colors.brand.card.numberBg,
          borderRadius: 8,
        }}
      >
        <Text
          className="text-base font-bold"
          style={{ color: colors.brand.card.numberText }}
        >
          {String(index + 1).padStart(2, '0')}
        </Text>
      </View>

      {/* Exam Info */}
      <View className="flex-1">
        <Text
          className="mb-1 text-sm font-semibold"
          style={{ color: colors.text.primary }}
          numberOfLines={1}
        >
          {examName}
        </Text>
        <Text
          className="text-xs"
          style={{ color: colors.text.secondary }}
        >
          {questionCount}
          {' '}
          câu •
          {durationMinutes}
          {' '}
          phút
        </Text>
      </View>

      {/* Category Badge - Absolute Positioned Top Right */}
      <View
        className="absolute rounded-tr-xl rounded-bl-xl px-3 py-1"
        style={{
          top: 0,
          right: 0,
          backgroundColor: categoryColors.bg,
          borderBottomWidth: 1,
          borderLeftWidth: 1,
          borderColor: categoryColors.border,
        }}
      >
        <Text
          className="text-[10px] font-bold tracking-wider uppercase"
          style={{ color: categoryColors.text }}
        >
          {category === 'CO_SO' ? 'Cơ sở' : 'Chuyên môn'}
        </Text>
      </View>

      {/* Status Badge */}
      <View
        className="ml-2 shrink-0 rounded-full px-3 py-1"
        style={{
          backgroundColor: statusColors.bg,
        }}
      >
        <Text
          className="text-xs font-medium"
          style={{ color: statusColors.text }}
        >
          {isCompleted ? 'Đã hoàn thành' : 'Chưa làm'}
        </Text>
      </View>
    </View>
  );
}
