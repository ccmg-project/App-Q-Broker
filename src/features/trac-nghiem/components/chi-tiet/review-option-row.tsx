import type { AnswerOption } from '../../types';

import * as React from 'react';
import { Pressable, Text, View } from '@/components/ui';

type ReviewOptionRowProps = {
  option: AnswerOption;
  /** Người dùng đã chọn đáp án này */
  userSelected: boolean;
  /** Đây là đáp án đúng */
  isCorrect: boolean;
};

/**
 * Hiển thị đáp án trong chế độ xem lại bài làm:
 * - Đúng → viền xanh lá dashed, badge xanh
 * - Sai (người chọn) → viền đỏ solid, badge đỏ
 * - Bình thường → viền xám nhạt
 */
export function ReviewOptionRow({ option, userSelected, isCorrect }: ReviewOptionRowProps) {
  const isWrongPick = userSelected && !isCorrect;

  const containerCls = [
    'mb-3 flex-row items-center rounded-2xl bg-white px-4 py-4 dark:bg-neutral-800 border',
    isCorrect
      ? 'border-2 border-dashed border-[#4caf50]'
      : isWrongPick
        ? 'border-2 border-[#e53935] bg-red-50'
        : 'border-neutral-100 dark:border-neutral-700',
  ].join(' ');

  const badgeCls = [
    'mr-4 size-9 items-center justify-center rounded-full',
    isCorrect ? 'bg-[#4caf50]' : isWrongPick ? 'bg-[#e53935]' : 'bg-[#dce9f5]',
  ].join(' ');

  const badgeTextCls = [
    'text-sm font-bold',
    isCorrect || isWrongPick ? 'text-white' : 'text-[#2E3C4B]',
  ].join(' ');

  const answerTextCls = [
    'flex-1 text-sm',
    isWrongPick
      ? 'text-[#e53935]'
      : isCorrect
        ? 'text-[#2e7d32]'
        : 'text-neutral-500 dark:text-neutral-400',
  ].join(' ');

  return (
    <View className={containerCls}>
      <View className={badgeCls}>
        <Text className={badgeTextCls}>{option.key}</Text>
      </View>
      <Text className={answerTextCls}>{option.text}</Text>
      <Pressable className="ml-2 p-1" hitSlop={8}>
        <Text className="text-base text-neutral-400">🔊</Text>
      </Pressable>
    </View>
  );
}
