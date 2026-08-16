import * as React from 'react';

import { Pressable, Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';

type NavigateActionsProps = {
  onPrev: () => void;
  onNext: () => void;
  onReview: () => void;
  onBookmark?: () => void;
  isBookmarked?: boolean;
  isFirst: boolean;
  isLast: boolean;
};

export function NavigateActions({
  onPrev,
  onNext,
  onReview,
  onBookmark,
  isBookmarked,
  isFirst,
}: NavigateActionsProps) {
  return (
    <View
      className="flex-row items-center justify-between border-t border-neutral-200 bg-white px-4 py-3 dark:border-neutral-700 dark:bg-neutral-800"
    >
      <Pressable
        onPress={onPrev}
        disabled={isFirst}
        className={`flex-row items-center rounded-2xl px-5 py-3 ${
          isFirst ? 'bg-neutral-200 dark:bg-neutral-700' : 'bg-neutral-100 dark:bg-neutral-700'
        }`}
        hitSlop={4}
      >
        <Text className={`text-sm font-medium ${isFirst ? 'text-neutral-400' : 'text-[#202244] dark:text-white'}`}>
          {'< Trước'}
        </Text>
      </Pressable>

      <View className="flex-row items-center gap-2">
        <Pressable
          onPress={onReview}
          className="size-11 items-center justify-center rounded-2xl bg-neutral-100 dark:bg-neutral-700"
          hitSlop={4}
        >
          <Text className="text-base text-[#202244] dark:text-white">☰</Text>
        </Pressable>
        {onBookmark && (
          <Pressable
            onPress={onBookmark}
            className="size-11 items-center justify-center rounded-2xl bg-neutral-100 dark:bg-neutral-700"
            hitSlop={4}
          >
            <Text className="text-base" style={{ color: isBookmarked ? colors.brand.primary : '#94A3B8' }}>
              ★
            </Text>
          </Pressable>
        )}
      </View>

      <Pressable
        onPress={onNext}
        className="flex-row items-center rounded-2xl px-5 py-3"
        style={{ backgroundColor: colors.brand.primary }}
        hitSlop={4}
      >
        <Text className="text-sm font-medium text-white">
          {'Tiếp '}
          {'>'}
        </Text>
      </Pressable>
    </View>
  );
}
