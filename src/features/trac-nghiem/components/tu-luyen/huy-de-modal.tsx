import * as React from 'react';
import { ActivityIndicator, Modal } from 'react-native';

import { Pressable, Text, View } from '@/components/ui';

type HuyDeModalProps = {
  visible: boolean;
  loading?: boolean;
  /** Ở lại làm bài */
  onCancel: () => void;
  /** Thoát và xoá đề tự luyện */
  onExit: () => void;
};

/**
 * Dialog xác nhận khi thoát khỏi đề tự luyện. Khác đề thường: đề tự luyện là
 * phiên dùng-một-lần nên thoát đồng nghĩa với xoá đề (`DELETE /custom-exams`),
 * không lưu tiến độ.
 */
export function HuyDeModal({ visible, loading, onCancel, onExit }: HuyDeModalProps) {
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
              Huỷ đề tự luyện
            </Text>
            <Text className="text-center text-sm/6 text-neutral-600 dark:text-neutral-300">
              Đề tự luyện không lưu lại tiến độ. Nếu thoát bây giờ, đề này sẽ bị
              xoá và bạn cần tạo đề mới để luyện tiếp. Bạn có chắc chắn muốn thoát?
            </Text>
          </View>

          <View className="h-px bg-neutral-200 dark:bg-neutral-700" />

          <View className="flex-row items-center justify-end gap-8 px-6 py-4">
            <Pressable onPress={onCancel} disabled={loading} hitSlop={8}>
              <Text className="text-base font-semibold text-neutral-700 dark:text-neutral-200">
                Ở lại
              </Text>
            </Pressable>
            <Pressable onPress={onExit} disabled={loading} hitSlop={8}>
              {loading
                ? <ActivityIndicator color="#e53935" />
                : (
                    <Text className="text-base font-semibold text-[#e53935]">
                      Thoát & xoá đề
                    </Text>
                  )}
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
