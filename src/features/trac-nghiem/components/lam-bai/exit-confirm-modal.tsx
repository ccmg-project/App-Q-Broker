import * as React from 'react';
import { Modal } from 'react-native';

import { Pressable, Text, View } from '@/components/ui';

type ExitConfirmModalProps = {
  visible: boolean;
  /** Hủy thoát, ở lại làm bài */
  onCancel: () => void;
  /** Xác nhận thoát (tiến độ đã được lưu) */
  onExit: () => void;
};

/**
 * Dialog xác nhận khi người dùng thoát khỏi bài đang làm dở.
 * Tiến độ sẽ được lưu lại để tiếp tục sau.
 */
export function ExitConfirmModal({ visible, onCancel, onExit }: ExitConfirmModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <Pressable
        onPress={onCancel}
        className="flex-1 items-center justify-center bg-black/50 px-8"
      >
        <Pressable
          className="w-full max-w-sm rounded-3xl bg-white dark:bg-neutral-800"
          onPress={() => {}}
        >
          <View className="px-6 pt-6 pb-5">
            <Text className="mb-3 text-center text-xl font-bold text-neutral-900 dark:text-white">
              Thoát trắc nghiệm
            </Text>
            <Text className="text-center text-sm/6 text-neutral-600 dark:text-neutral-300">
              Tiến độ làm bài của bạn sẽ được lưu lại để bạn có thể tiếp tục sau. Bạn có chắc chắn muốn thoát ngay bây giờ?
            </Text>
          </View>

          <View className="h-px bg-neutral-200 dark:bg-neutral-700" />

          <View className="flex-row items-center justify-end gap-8 px-6 py-4">
            <Pressable onPress={onCancel} hitSlop={8}>
              <Text className="text-base font-semibold text-neutral-700 dark:text-neutral-200">
                Hủy
              </Text>
            </Pressable>
            <Pressable onPress={onExit} hitSlop={8}>
              <Text className="text-base font-semibold text-[#e53935]">
                Thoát
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
