import type * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';
import { Clock } from '@/components/ui/icons';

type ResumeExamCardProps = {
  examName: string;
  startedAt: number;
  timeLeft: number;
  totalQuestions: number;
  answeredQuestions: number;
  onContinue: () => void;
  onDelete?: () => void;
  isDeleting?: boolean;
};

/**
 * Card hiển thị khi user CÓ bài làm dở.
 * - Có thể tiếp tục (`onContinue`) hoặc xoá để tạo lại (`onDelete`).
 */
export function ResumeExamCard({
  examName,
  startedAt,
  timeLeft,
  totalQuestions,
  answeredQuestions,
  onContinue,
  onDelete,
  isDeleting,
}: ResumeExamCardProps) {
  const minutes = Math.max(0, Math.floor(timeLeft / 60));
  const seconds = Math.max(0, timeLeft % 60);
  const progress = totalQuestions > 0
    ? Math.round((answeredQuestions / totalQuestions) * 100)
    : 0;
  const startedAtDate = new Date(startedAt);

  return (
    <View
      className="rounded-3xl p-5"
      style={{ backgroundColor: colors.brand.background }}
    >
      <View className="mb-1 flex-row items-center justify-between">
        <Text className="text-lg font-bold text-[#202244] dark:text-white">
          {examName || 'Bài thi đang làm dở'}
        </Text>
        {onDelete && (
          <Pressable
            onPress={onDelete}
            disabled={isDeleting}
            hitSlop={8}
            className="rounded-full px-3 py-1"
            style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
          >
            <Text className="text-xs font-semibold text-danger-500">
              {isDeleting ? 'Đang xoá...' : 'Xoá'}
            </Text>
          </Pressable>
        )}
      </View>

      <Text className="mb-3 text-xs text-neutral-500 dark:text-neutral-400">
        {'Bắt đầu lúc '}
        {startedAtDate.toLocaleString('vi-VN')}
      </Text>

      <View className="mb-4 flex-row items-center gap-3 rounded-2xl bg-white px-4 py-3 dark:bg-neutral-800">
        <Clock color={colors.brand.primary} width={20} height={20} />
        <Text className="text-base font-bold text-[#202244] dark:text-white">
          {`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`}
        </Text>
        <Text className="ml-auto text-xs text-neutral-500 dark:text-neutral-400">
          {answeredQuestions}
          /
          {totalQuestions}
          {' '}
          câu
        </Text>
      </View>

      <View className="mb-4">
        <View className="h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700">
          <View
            className="h-full rounded-full"
            style={{
              width: `${progress}%`,
              backgroundColor: colors.brand.primary,
            }}
          />
        </View>
        <Text className="mt-1 text-right text-xs text-neutral-500 dark:text-neutral-400">
          {progress}
          % hoàn thành
        </Text>
      </View>

      <Pressable
        onPress={onContinue}
        className="items-center rounded-2xl py-4"
        style={{ backgroundColor: colors.brand.primary }}
        hitSlop={8}
      >
        <Text className="text-base font-bold tracking-wider text-white uppercase">
          Tiếp tục làm bài
        </Text>
      </Pressable>
    </View>
  );
}
