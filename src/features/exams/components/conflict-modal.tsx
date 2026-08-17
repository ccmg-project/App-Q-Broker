import type { ExamTab } from '../types';

import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';
import { examTabLabel } from '../types';

type ConflictModalProps = {
  targetTab: ExamTab;
  onClose: () => void;
  onConfirm: () => void;
  loading?: boolean;
};

export function ConflictModal({
  targetTab,
  onClose,
  onConfirm,
  loading,
}: ConflictModalProps) {
  return (
    <View
      className="absolute inset-0 items-center justify-center bg-black/40 px-8"
      pointerEvents="auto"
    >
      <View className="w-full max-w-sm rounded-3xl bg-white">
        <View className="px-6 pt-6 pb-4">
          <Text className="mb-2 text-center text-lg font-bold text-[#202244]">
            Đang có bài làm dở
          </Text>
          <Text className="text-center text-sm/6 text-neutral-600">
            {'Bạn đang có bài thi '}
            {examTabLabel(targetTab === 'co-so' ? 'chuyen-mon' : 'co-so')}
            {' làm dở.\nTạo đề mới sẽ xoá bài làm dở đó. Bạn có chắc muốn tiếp tục?'}
          </Text>
        </View>
        <View className="h-px bg-neutral-200" />
        <View className="flex-row items-center justify-end gap-6 px-6 py-4">
          <Pressable onPress={onClose} hitSlop={8}>
            <Text className="text-base font-semibold text-neutral-700">
              Bỏ qua
            </Text>
          </Pressable>
          <Pressable onPress={onConfirm} hitSlop={8} disabled={loading}>
            <Text className="text-base font-semibold text-danger-500">
              {loading ? 'Đang tạo...' : 'Tạo mới'}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
