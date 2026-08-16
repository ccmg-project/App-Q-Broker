import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';

type ResultActionsProps = {
  onViewHistory?: () => void;
  onRetry?: () => void;
  onShareFeed?: () => void;
  passed: boolean;
  loading?: boolean;
};

/**
 * Các nút hành động dưới ShareCard - xem lịch sử / làm lại / chia sẻ.
 * Mirror với `ResultActions` mini-app.
 */
export function ResultActions({
  onViewHistory,
  onRetry,
  onShareFeed,
  passed,
  loading,
}: ResultActionsProps) {
  return (
    <View className="gap-3 px-4">
      {onShareFeed && (
        <Pressable
          onPress={onShareFeed}
          disabled={loading}
          className="items-center rounded-2xl py-4"
          style={{ backgroundColor: colors.brand.primary, opacity: loading ? 0.6 : 1 }}
          hitSlop={8}
        >
          <Text className="text-base font-bold tracking-wider text-white uppercase">
            {loading ? 'Đang chia sẻ...' : 'Chia sẻ thành tích'}
          </Text>
        </Pressable>
      )}

      <View className="flex-row gap-3">
        {onRetry && (
          <Pressable
            onPress={onRetry}
            className="flex-1 items-center rounded-2xl bg-white py-3 dark:bg-neutral-800"
            hitSlop={8}
          >
            <Text className="text-sm font-semibold text-[#202244] dark:text-white">
              Làm lại
            </Text>
          </Pressable>
        )}
        {onViewHistory && (
          <Pressable
            onPress={onViewHistory}
            className="flex-1 items-center rounded-2xl bg-white py-3 dark:bg-neutral-800"
            hitSlop={8}
          >
            <Text className="text-sm font-semibold text-[#202244] dark:text-white">
              Xem lịch sử
            </Text>
          </Pressable>
        )}
      </View>

      {!passed && (
        <View className="rounded-2xl bg-red-50 px-4 py-3 dark:bg-red-950">
          <Text className="text-center text-sm font-semibold text-danger-500">
            Bạn chưa đạt 70%. Hãy làm lại để cải thiện nhé!
          </Text>
        </View>
      )}
    </View>
  );
}
