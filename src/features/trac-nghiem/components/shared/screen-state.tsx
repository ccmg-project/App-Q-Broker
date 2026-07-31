import * as React from 'react';
import { ActivityIndicator } from 'react-native';

import { Pressable, Text, View } from '@/components/ui';
import { getApiErrorMessage } from '@/lib/api';

/** Trạng thái đang tải dữ liệu từ API, dùng chung cho các màn trắc nghiệm. */
export function LoadingState({ label = 'Đang tải…' }: { label?: string }) {
  return (
    <View className="flex-1 items-center justify-center gap-3">
      <ActivityIndicator />
      <Text className="text-sm text-neutral-500">{label}</Text>
    </View>
  );
}

type ErrorStateProps = {
  error: unknown;
  onRetry?: () => void;
};

/** Hiển thị message lỗi do BE trả về kèm nút thử lại. */
export function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <View className="flex-1 items-center justify-center gap-4 px-8">
      <Text className="text-center text-sm text-neutral-500">
        {getApiErrorMessage(error)}
      </Text>
      {onRetry && (
        <Pressable
          onPress={onRetry}
          className="rounded-full bg-[#2E3C4B] px-6 py-2.5"
          hitSlop={8}
        >
          <Text className="text-sm font-semibold text-white">Thử lại</Text>
        </Pressable>
      )}
    </View>
  );
}
