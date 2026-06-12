import * as React from 'react';
import { Modal } from 'react-native';

import { Pressable, Text, View } from '@/components/ui';

export function DevNoticeModal({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        onPress={onClose}
        className="flex-1 items-center justify-center bg-black/50 px-8"
      >
        <View className="w-full max-w-sm rounded-2xl bg-white p-6 dark:bg-neutral-800">
          <Text className="mb-2 text-center text-lg font-bold text-neutral-900 dark:text-white">
            Thông báo
          </Text>
          <Text className="mb-5 text-center text-sm text-neutral-600 dark:text-neutral-300">
            Chức năng đang phát triển
          </Text>
          <Pressable
            onPress={onClose}
            className="items-center rounded-xl bg-blue-700 py-3"
          >
            <Text className="font-semibold text-white">Đã hiểu</Text>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}
