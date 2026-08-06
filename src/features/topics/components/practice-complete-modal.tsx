import * as React from 'react';
import { Modal } from 'react-native';

import { Pressable, Text, View } from '@/components/ui';

type PracticeCompleteModalProps = {
  visible: boolean;
  onConfirm: () => void;
};

export function PracticeCompleteModal({ visible, onConfirm }: PracticeCompleteModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onConfirm}
    >
      <View className="flex-1 items-center justify-center bg-black/50 px-8">
        <View className="w-full max-w-sm rounded-3xl bg-white dark:bg-neutral-800">
          <View className="px-6 pt-6 pb-5">
            <Text className="mb-3 text-center text-xl font-bold text-neutral-900 dark:text-white">
              Completed
            </Text>
            <Text className="text-center text-sm/6 text-neutral-600 dark:text-neutral-300">
              You have finished the practice session!
            </Text>
          </View>

          <View className="h-px bg-neutral-200 dark:bg-neutral-700" />

          <View className="flex-row items-center justify-end px-6 py-4">
            <Pressable onPress={onConfirm} hitSlop={8}>
              <Text className="text-base font-semibold text-blue-500">
                Confirm
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
