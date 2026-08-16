import * as React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';

import colors from '@/components/ui/colors';

/**
 * Modal tập trung mọi pop-up trong QuizScreen: incomplete / early / submit / timeup / exit.
 * Mirror UX `QuizModal` mini-app.
 */
type QuizModalType = 'none' | 'incomplete' | 'early' | 'submit' | 'timeup' | 'exit';

type QuizModalProps = {
  modalType: QuizModalType;
  onClose: () => void;
  onSubmit: () => void;
  onConfirmExit: () => void;
  isSubmitting?: boolean;
};

export function QuizModal({
  modalType,
  onClose,
  onSubmit,
  onConfirmExit,
  isSubmitting,
}: QuizModalProps) {
  if (modalType === 'none')
    return null;

  let title = '';
  let message = '';
  let primaryLabel = 'Đồng ý';
  let danger = false;
  let onPrimary = onSubmit;

  switch (modalType) {
    case 'incomplete':
      title = 'Chưa hoàn thành';
      message = 'Bạn vẫn còn câu chưa trả lời. Bạn có chắc muốn nộp bài luôn không?';
      primaryLabel = 'Nộp luôn';
      break;
    case 'early':
      title = 'Nộp bài sớm';
      message = 'Bạn còn khá nhiều thời gian. Bạn có chắc muốn nộp bài luôn không?';
      primaryLabel = 'Nộp luôn';
      break;
    case 'submit':
      title = 'Nộp bài';
      message = 'Bạn đã trả lời tất cả câu hỏi. Bạn có chắc muốn nộp bài?';
      primaryLabel = 'Nộp bài';
      break;
    case 'timeup':
      title = 'Hết giờ';
      message = 'Đã hết thời gian làm bài. Hệ thống sẽ tự động nộp bài của bạn.';
      primaryLabel = 'Nộp bài';
      break;
    case 'exit':
      title = 'Thoát bài thi?';
      message = 'Bài làm của bạn sẽ được lưu để bạn có thể tiếp tục sau. Bạn có chắc muốn thoát?';
      primaryLabel = 'Thoát';
      onPrimary = onConfirmExit;
      danger = true;
      break;
  }

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View className="flex-1 items-center justify-center bg-black/50 px-8">
        <View className="w-full max-w-sm rounded-3xl bg-white dark:bg-neutral-800">
          <View className="px-6 pt-6 pb-4">
            <Text className="mb-2 text-center text-lg font-bold text-[#202244] dark:text-white">
              {title}
            </Text>
            <Text className="text-center text-sm/6 text-neutral-600 dark:text-neutral-300">
              {message}
            </Text>
          </View>
          <View className="h-px bg-neutral-200 dark:bg-neutral-700" />
          <View className="flex-row items-center justify-end gap-6 px-6 py-4">
            <Pressable onPress={onClose} hitSlop={8}>
              <Text className="text-base font-semibold text-neutral-700 dark:text-neutral-200">
                Huỷ
              </Text>
            </Pressable>
            <Pressable onPress={onPrimary} hitSlop={8} disabled={isSubmitting}>
              <Text
                className="text-base font-semibold"
                style={{ color: danger ? colors.danger[500] : colors.brand.primary }}
              >
                {isSubmitting ? 'Đang nộp...' : primaryLabel}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
