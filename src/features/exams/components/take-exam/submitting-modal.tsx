import * as React from 'react';
import { ActivityIndicator, Modal } from 'react-native';

import { Text, View } from '@/components/ui';

type SubmittingModalProps = {
  visible: boolean;
};

/**
 * Dialog trạng thái "Đang nộp bài" hiển thị trong lúc hệ thống ghi nhận bài làm.
 * Không có nút đóng — tự tắt khi điều hướng sang trang kết quả.
 */
export function SubmittingModal({ visible }: SubmittingModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 items-center justify-center bg-black/50 px-8">
        <View className="w-full max-w-sm rounded-3xl bg-white dark:bg-neutral-800">
          <View className="px-6 pt-6 pb-5">
            <Text className="mb-3 text-center text-xl font-bold text-neutral-900 dark:text-white">
              Đang nộp bài
            </Text>
            <Text className="text-center text-sm/6 text-neutral-600 dark:text-neutral-300">
              Hệ thống đang ghi nhận bài làm của bạn. Vui lòng không thoát ứng dụng...
            </Text>
          </View>

          <View className="h-px bg-neutral-200 dark:bg-neutral-700" />

          <View className="items-center py-4">
            <ActivityIndicator color="#2E3C4B" />
          </View>
        </View>
      </View>
    </Modal>
  );
}
