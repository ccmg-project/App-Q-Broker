import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';

type HistoryItem = {
  id: string;
  date: string;
  score: number;
  totalScore: number;
  result: 'pass' | 'fail';
};

type HistorySectionProps = {
  historyData: HistoryItem[];
  onItemClick?: (id: string) => void;
};

/**
 * HistorySection - Mirror 100% UI/UX from mini-app
 * Hiển thị lịch sử các bài thi đã làm
 */
export function HistorySection({
  historyData,
  onItemClick,
}: HistorySectionProps) {
  if (!historyData || historyData.length === 0) {
    return (
      <View className="px-4">
        <Text
          className="mb-3 text-sm font-bold"
          style={{ color: colors.text.primary }}
        >
          Lịch sử thi
        </Text>
        <View
          className="items-center justify-center rounded-xl p-4"
          style={{
            backgroundColor: colors.background.primary,
          }}
        >
          <Text style={{ color: colors.text.muted }}>
            Chưa có lịch sử thi
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className="px-4">
      <Text
        className="mb-3 text-sm font-bold"
        style={{ color: colors.text.primary }}
      >
        Lịch sử thi
      </Text>
      <View className="flex-col gap-4">
        {historyData.map((item) => (
          <HistoryItemCard
            key={item.id}
            item={item}
            onPress={() => onItemClick?.(item.id)}
          />
        ))}
      </View>
    </View>
  );
}

type HistoryItemCardProps = {
  item: HistoryItem;
  onPress?: () => void;
};

function HistoryItemCard({ item, onPress }: HistoryItemCardProps) {
  const isPass = item.result === 'pass';

  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center justify-between rounded-xl p-4"
      style={{
        backgroundColor: colors.background.primary,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
        borderWidth: 1,
        borderColor: colors.gray[100],
      }}
      hitSlop={8}
    >
      <View className="flex-row items-center gap-4">
        {/* Status Icon */}
        <View
          className="items-center justify-center rounded-xl"
          style={{
            width: 48,
            height: 48,
            backgroundColor: isPass
              ? colors.brand.status.success.bg
              : colors.brand.status.error.bg,
          }}
        >
          <View
            className="items-center justify-center rounded-full"
            style={{
              width: 32,
              height: 32,
              backgroundColor: isPass
                ? colors.brand.status.success.fill
                : colors.brand.status.error.fill,
            }}
          >
            {isPass ? (
              // Check icon
              <View className="size-5 items-center justify-center">
                <View
                  className="absolute h-0.5 w-2.5"
                  style={{
                    backgroundColor: '#FFFFFF',
                    transform: [{ rotate: '45deg' }],
                    top: 10,
                    left: 2,
                  }}
                />
                <View
                  className="absolute h-0.5 w-4"
                  style={{
                    backgroundColor: '#FFFFFF',
                    transform: [{ rotate: '-45deg' }],
                    top: 8,
                    left: 4,
                  }}
                />
              </View>
            ) : (
              // X icon
              <View className="size-5 items-center justify-center">
                <View
                  className="absolute h-4 w-0.5"
                  style={{
                    backgroundColor: '#FFFFFF',
                    transform: [{ rotate: '45deg' }],
                  }}
                />
                <View
                  className="absolute h-4 w-0.5"
                  style={{
                    backgroundColor: '#FFFFFF',
                    transform: [{ rotate: '-45deg' }],
                  }}
                />
              </View>
            )}
          </View>
        </View>

        {/* Info */}
        <View>
          <Text
            className="mb-1 text-sm font-medium"
            style={{ color: colors.text.muted }}
          >
            {item.date}
          </Text>
          <Text
            className="text-sm font-bold"
            style={{ color: colors.text.primary }}
          >
            Điểm: {item.score}/{item.totalScore}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
