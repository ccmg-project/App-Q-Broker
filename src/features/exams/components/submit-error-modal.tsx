import * as React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';

import colors from '@/components/ui/colors';

type SubmitErrorModalProps = {
  visible: boolean;
  message: string;
  onRetry: () => void;
  onDismiss: () => void;
  isRetrying?: boolean;
};

/**
 * Modal hiển thị khi nộp bài thất bại (sau khi retry tự động ở api.ts đã cạn kiệt).
 * Cho phép user chủ động retry lại; tránh phải thoát app / reload để nộp lại.
 *
 * Vì sao tách riêng (không dùng QuizModal): QuizModal chỉ phục vụ confirm flow
 * (incomplete/early/submit/timeup/exit) với message cố định. Message lỗi đến từ
 * BE phải động và có CTA khác (Retry thay vì Submit).
 */
export function SubmitErrorModal({
  visible,
  message,
  onRetry,
  onDismiss,
  isRetrying,
}: SubmitErrorModalProps) {
  if (!visible)
    return null;

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      onRequestClose={onDismiss}
    >
      <View className="flex-1 items-center justify-center bg-black/50 px-8">
        <View className="w-full max-w-sm rounded-3xl bg-white dark:bg-neutral-800">
          <View className="px-6 pt-6 pb-4">
            <Text className="mb-2 text-center text-lg font-bold text-[#202244] dark:text-white">
              Nộp bài thất bại
            </Text>
            <Text className="text-center text-sm/6 text-neutral-600 dark:text-neutral-300">
              {message}
            </Text>
          </View>
          <View className="h-px bg-neutral-200 dark:bg-neutral-700" />
          <View className="flex-row items-center justify-end gap-6 px-6 py-4">
            <Pressable onPress={onDismiss} hitSlop={8} disabled={isRetrying}>
              <Text className="text-base font-semibold text-neutral-700 dark:text-neutral-200">
                Đóng
              </Text>
            </Pressable>
            <Pressable onPress={onRetry} hitSlop={8} disabled={isRetrying}>
              <Text
                className="text-base font-semibold"
                style={{ color: colors.brand.primary }}
              >
                {isRetrying ? 'Đang thử lại...' : 'Thử lại'}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
