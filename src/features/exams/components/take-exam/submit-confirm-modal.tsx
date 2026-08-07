import * as React from 'react';
import { Modal } from 'react-native';

import { Pressable, Text, View } from '@/components/ui';

type SubmitConfirmModalProps = {
  visible: boolean;
  /** Tiếp tục làm bài (đóng dialog) */
  onContinue: () => void;
  /** Xác nhận nộp bài */
  onSubmit: () => void;
};

/**
 * Dialog xác nhận khi người dùng nộp bài lúc chưa trả lời hết câu hỏi.
 */
export function SubmitConfirmModal({ visible, onContinue, onSubmit }: SubmitConfirmModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onContinue}
    >
      <Pressable
        onPress={onContinue}
        className="flex-1 items-center justify-center bg-black/50 px-8"
      >
        {/* Chặn sự kiện chạm xuyên xuống backdrop */}
        <Pressable
          className="w-full max-w-sm rounded-3xl bg-white dark:bg-neutral-800"
          onPress={() => {}}
        >
          <View className="px-6 pt-6 pb-5">
            <Text className="mb-3 text-center text-xl font-bold text-neutral-900 dark:text-white">
              Chưa hoàn thành
            </Text>
            <Text className="text-center text-sm/6 text-neutral-600 dark:text-neutral-300">
              Bạn vẫn chưa hoàn thành toàn bộ câu hỏi. Bạn có muốn nộp bài luôn không?
            </Text>
          </View>

          <View className="h-px bg-neutral-200 dark:bg-neutral-700" />

          <View className="flex-row items-center justify-end gap-8 px-6 py-4">
            <Pressable onPress={onContinue} hitSlop={8}>
              <Text className="text-base font-semibold text-neutral-700 dark:text-neutral-200">
                Làm tiếp
              </Text>
            </Pressable>
            <Pressable onPress={onSubmit} hitSlop={8}>
              <Text className="text-base font-semibold text-blue-500">
                Nộp bài
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
