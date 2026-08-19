import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';

type ResultActionsProps = {
  onViewHistory?: () => void;
  onRetry?: () => void;
  onShareFeed?: () => void;
  passed?: boolean;
  loading?: boolean;
};

/**
 * ResultActions - Mirror 100% UI/UX from mini-app
 * Các nút hành động dưới ShareCard: xem lịch sử / làm lại / chia sẻ
 */
export function ResultActions({
  onViewHistory,
  onRetry,
  onShareFeed,
  loading = false,
}: ResultActionsProps) {
  return (
    <View
      className="flex-col gap-3 px-4 pt-4 pb-2"
      style={{ backgroundColor: colors.background.secondary }}
    >
      {onShareFeed
        ? (
            <>
              {/* Share Achievement Button - Primary */}
              <Pressable
                onPress={loading ? undefined : onShareFeed}
                disabled={loading}
                className="items-center rounded-xl py-3 shadow-md"
                style={{
                  backgroundColor: colors.brand.blue,
                  opacity: loading ? 0.6 : 1,
                }}
                hitSlop={8}
              >
                {loading
                  ? (
                      <View className="flex-row items-center gap-2">
                        <View className="size-5 items-center justify-center">
                          {/* Bouncing loader dots */}
                          <View className="relative size-5">
                            <View
                              className="absolute h-2 w-2 rounded-full"
                              style={{
                                top: 0,
                                left: '50%',
                                marginLeft: -4,
                                backgroundColor: '#fff',
                              }}
                            />
                            <View
                              className="absolute h-2 w-2 rounded-full"
                              style={{
                                animationDelay: '0.16s',
                                bottom: 0,
                                left: 0,
                                backgroundColor: '#fff',
                              }}
                            />
                            <View
                              className="absolute h-2 w-2 rounded-full"
                              style={{
                                animationDelay: '0.32s',
                                bottom: 0,
                                right: 0,
                                backgroundColor: '#fff',
                              }}
                            />
                          </View>
                        </View>
                        <Text className="text-base font-bold text-white">
                          Đang chia sẻ...
                        </Text>
                      </View>
                    )
                  : (
                      <Text className="text-base font-bold text-white">
                        Chia sẻ thành tích
                      </Text>
                    )}
              </Pressable>

              {/* Secondary Buttons Row */}
              <View className="mt-1 flex-row gap-3">
                {onRetry && (
                  <Pressable
                    onPress={onRetry}
                    className="flex-1 items-center rounded-xl border border-[#E5E7EB] bg-white py-3"
                    hitSlop={8}
                  >
                    <Text className="text-sm font-semibold text-[#202244]">
                      Làm lại
                    </Text>
                  </Pressable>
                )}
                {onViewHistory && (
                  <Pressable
                    onPress={onViewHistory}
                    className="flex-1 items-center rounded-xl border border-[#C8D9E6] bg-white py-3"
                    hitSlop={8}
                  >
                    <Text className="text-sm font-semibold text-[#202244]">
                      Xem lại bài làm
                    </Text>
                  </Pressable>
                )}
              </View>
            </>
          )
        : (
          /* No share button - just secondary buttons */
            <View className="mt-1 flex-row gap-3">
              {onRetry && (
                <Pressable
                  onPress={onRetry}
                  className="flex-1 items-center rounded-xl border border-[#E5E7EB] bg-white py-3"
                  hitSlop={8}
                >
                  <Text className="text-sm font-semibold text-[#202244]">
                    Làm lại
                  </Text>
                </Pressable>
              )}
              {onViewHistory && (
                <Pressable
                  onPress={onViewHistory}
                  className="flex-1 items-center rounded-xl border border-[#C8D9E6] bg-white py-3"
                  hitSlop={8}
                >
                  <Text className="text-sm font-semibold text-[#202244]">
                    Xem lại bài làm
                  </Text>
                </Pressable>
              )}
            </View>
          )}
    </View>
  );
}
