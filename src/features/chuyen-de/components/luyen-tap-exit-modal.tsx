import * as React from 'react';
import { Modal } from 'react-native';

import { Pressable, Text, View } from '@/components/ui';

type LuyenTapExitModalProps = {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export function LuyenTapExitModal({ visible, onCancel, onConfirm }: LuyenTapExitModalProps) {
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
              Kết thúc luyện tập?
            </Text>
            <Text className="text-center text-sm/6 text-neutral-600 dark:text-neutral-300">
              Kết quả luyện tập hiện tại sẽ không được lưu lại. Bạn có chắc chắn muốn thoát?
            </Text>
          </View>

          <View className="h-px bg-neutral-200 dark:bg-neutral-700" />

          <View className="flex-row items-center justify-end gap-8 px-6 py-4">
            <Pressable onPress={onCancel} hitSlop={8}>
              <Text className="text-base font-semibold text-neutral-700 dark:text-neutral-200">
                Hủy
              </Text>
            </Pressable>
            <Pressable onPress={onConfirm} hitSlop={8}>
              <Text className="text-base font-semibold text-[#e53935]">
                Xác nhận
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
