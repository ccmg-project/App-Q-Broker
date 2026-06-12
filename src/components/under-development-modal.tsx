import { Modal as RNModal } from 'react-native';

import { Pressable, Text, View } from '@/components/ui';
import { Bell as BellIcon } from '@/components/ui/icons';

type UnderDevelopmentModalProps = {
  visible: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
};

export function UnderDevelopmentModal({
  visible,
  onClose,
  title = 'Thông báo',
  message = 'Tính năng này hiện đang trong quá trình phát triển và kiểm thử hệ thống. Vui lòng quay lại sau!',
}: UnderDevelopmentModalProps) {
  return (
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View className="flex-1 items-center justify-center bg-black/50 px-8">
        <View className="w-full items-center rounded-2xl bg-white p-6 dark:bg-neutral-800">
          <View className="mb-4 size-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-950">
            <BellIcon width={28} height={28} color="#2563EB" />
          </View>
          <Text className="mb-2 text-xl font-bold text-neutral-900 dark:text-white">
            {title}
          </Text>
          <Text className="mb-6 text-center text-base text-neutral-500 dark:text-neutral-400">
            {message}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={onClose}
            className="w-full items-center rounded-xl bg-blue-600 py-4"
          >
            <Text className="text-base font-semibold text-white">
              Tôi đã hiểu
            </Text>
          </Pressable>
        </View>
      </View>
    </RNModal>
  );
}
