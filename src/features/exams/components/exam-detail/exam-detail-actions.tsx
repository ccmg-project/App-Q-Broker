import * as React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Pressable, Text, View } from '@/components/ui';

type ExamDetailActionsProps = {
  /** Có bài đang làm dở → hiện Tiếp tục / Làm lại từ đầu */
  hasProgress: boolean;
  onStart: () => void;
  onResume: () => void;
  onRestart: () => void;
};

/**
 * Thanh nút cố định dưới màn hình thông tin trắc nghiệm.
 * - Chưa có tiến độ: nút "Bắt đầu làm bài".
 * - Có tiến độ: nút "Tiếp tục" + link "Làm lại từ đầu".
 */
export function ExamDetailActions({
  hasProgress,
  onStart,
  onResume,
  onRestart,
}: ExamDetailActionsProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="absolute inset-x-0 bottom-0 border-t border-neutral-200 bg-white px-4 dark:border-neutral-700 dark:bg-neutral-800"
      style={{ paddingBottom: insets.bottom + 12, paddingTop: 12 }}
    >
      {hasProgress
        ? (
            <>
              <Pressable
                onPress={onResume}
                className="items-center justify-center rounded-2xl bg-[#c8d8ea] py-4"
              >
                <Text className="text-base font-semibold text-[#2E3C4B]">Tiếp tục</Text>
              </Pressable>
              <Pressable onPress={onRestart} className="mt-2 items-center py-2" hitSlop={8}>
                <Text className="text-sm font-medium text-neutral-400">Làm lại từ đầu</Text>
              </Pressable>
            </>
          )
        : (
            <Pressable
              onPress={onStart}
              className="items-center justify-center rounded-2xl bg-[#c8d8ea] py-4"
            >
              <Text className="text-base font-semibold text-[#2E3C4B]">Bắt đầu làm bài</Text>
            </Pressable>
          )}
    </View>
  );
}
