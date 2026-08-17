import * as React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';

import colors from '@/components/ui/colors';

export type QuizModalType =
  | 'none'
  | 'incomplete'
  | 'early'
  | 'submit'
  | 'timeup'
  | 'exit'
  | 'resume';

type QuizModalProps = {
  modalType: QuizModalType;
  onClose: () => void;
  onSubmit: () => void;
  onConfirmExit?: () => void;
  onResume?: () => void;
  onStartFresh?: () => void;
  isSubmitting?: boolean;
};

/**
 * QuizModal - Mirror 100% UI/UX from mini-app
 * Tập trung mọi pop-up trong QuizScreen: resume / incomplete / early / submit / timeup / exit
 */
export function QuizModal({
  modalType,
  onClose,
  onSubmit,
  onConfirmExit,
  onResume,
  onStartFresh,
  isSubmitting = false,
}: QuizModalProps) {
  // Hiển thị loading state ngay trên modal
  if (isSubmitting) {
    return (
      <Modal visible transparent animationType="fade">
        <View className="flex-1 items-center justify-center bg-black/50">
          <View className="w-full max-w-sm items-center rounded-3xl bg-white px-6 py-5">
            <Text className="text-lg font-bold text-[#202244]">
              Đang nộp bài...
            </Text>
            <Text className="mt-2 text-sm text-[#545454]">
              Vui lòng chờ trong giây lát
            </Text>
          </View>
        </View>
      </Modal>
    );
  }

  if (modalType === 'none') return null;

  const getTitle = () => {
    switch (modalType) {
      case 'resume':
        return 'Tiếp tục bài thi?';
      case 'incomplete':
        return 'Chưa hoàn thành';
      case 'early':
        return 'Nộp bài sớm';
      case 'submit':
        return 'Nộp bài';
      case 'timeup':
        return 'Hết giờ';
      case 'exit':
        return 'Thoát bài thi?';
      default:
        return '';
    }
  };

  const getMessage = () => {
    switch (modalType) {
      case 'resume':
        return 'Bạn có một bài thi đang dở. Bạn muốn tiếp tục hay bắt đầu lại?';
      case 'incomplete':
        return 'Bạn vẫn còn câu chưa trả lời. Bạn có chắc muốn nộp bài luôn không?';
      case 'early':
        return 'Bạn còn khá nhiều thời gian. Bạn có chắc muốn nộp bài luôn không?';
      case 'submit':
        return 'Bạn đã trả lời tất cả câu hỏi. Bạn có chắc muốn nộp bài?';
      case 'timeup':
        return 'Đã hết thời gian làm bài. Hệ thống sẽ tự động nộp bài của bạn.';
      case 'exit':
        return 'Bài làm của bạn sẽ được lưu để bạn có thể tiếp tục sau. Bạn có chắc muốn thoát?';
      default:
        return '';
    }
  };

  const renderActions = () => {
    // Resume modal: có 2 nút
    if (modalType === 'resume') {
      return (
        <View className="flex-row items-center justify-end gap-6 px-6 py-4">
          <Pressable onPress={onStartFresh} hitSlop={8}>
            <Text className="text-base font-semibold text-neutral-700">
              Bắt đầu lại
            </Text>
          </Pressable>
          <Pressable onPress={onResume} hitSlop={8}>
            <Text
              className="text-base font-semibold"
              style={{ color: colors.brand.primary }}
            >
              Tiếp tục
            </Text>
          </Pressable>
        </View>
      );
    }

    // Exit modal: nút Huỷ + Thoát (danger)
    if (modalType === 'exit') {
      return (
        <View className="flex-row items-center justify-end gap-6 px-6 py-4">
          <Pressable onPress={onClose} hitSlop={8}>
            <Text className="text-base font-semibold text-neutral-700">
              Huỷ
            </Text>
          </Pressable>
          <Pressable onPress={onConfirmExit} hitSlop={8}>
            <Text className="text-base font-semibold text-danger-500">
              Thoát
            </Text>
          </Pressable>
        </View>
      );
    }

    // Timeup modal: chỉ có 1 nút Nộp bài
    if (modalType === 'timeup') {
      return (
        <View className="items-center px-6 py-4">
          <Pressable
            onPress={onSubmit}
            className="w-full items-center rounded-xl py-3"
            style={{ backgroundColor: colors.brand.primary }}
            hitSlop={8}
          >
            <Text className="text-base font-semibold text-white">
              Nộp bài
            </Text>
          </Pressable>
        </View>
      );
    }

    // Default: Tiếp tục làm + Nộp bài
    return (
      <View className="flex-row items-center justify-end gap-6 px-6 py-4">
        <Pressable onPress={onClose} hitSlop={8}>
          <Text className="text-base font-semibold text-neutral-700">
            Tiếp tục làm
          </Text>
        </Pressable>
        <Pressable onPress={onSubmit} hitSlop={8}>
          <Text
            className="text-base font-semibold"
            style={{ color: colors.brand.primary }}
          >
            Nộp bài
          </Text>
        </Pressable>
      </View>
    );
  };

  // Determine mask closable behavior
  const maskClosable =
    modalType !== 'timeup' &&
    modalType !== 'exit' &&
    modalType !== 'resume';

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      onRequestClose={maskClosable ? onClose : undefined}
    >
      <View className="flex-1 items-center justify-center bg-black/50 px-8">
        <View
          className="w-full max-w-sm rounded-3xl bg-white"
          style={{
            shadowColor: '#202244',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.15,
            shadowRadius: 24,
            elevation: 8,
          }}
        >
          {/* Header */}
          <View className="px-6 pt-6 pb-4">
            <Text className="mb-2 text-center text-lg font-bold text-[#202244]">
              {getTitle()}
            </Text>
            <Text className="text-center text-sm/6 text-neutral-600">
              {getMessage()}
            </Text>
          </View>

          {/* Divider */}
          <View className="h-px bg-neutral-200" />

          {/* Actions */}
          {renderActions()}
        </View>
      </View>
    </Modal>
  );
}
