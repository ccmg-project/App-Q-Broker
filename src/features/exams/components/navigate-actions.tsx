import * as React from 'react';
import Icon from 'react-native-remix-icon';

import { Pressable, Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';

type NavigateActionsProps = {
  onPrev: () => void;
  onNext: () => void;
  onReview: () => void;
  onBookmark?: () => void;
  isBookmarked?: boolean;
  onMute?: () => void;
  isMuted?: boolean;
  isFirst: boolean;
  isLast: boolean;
};

export function NavigateActions({
  onPrev,
  onNext,
  onReview,
  onBookmark,
  isBookmarked,
  onMute,
  isMuted,
  isFirst,
}: NavigateActionsProps) {
  return (
    <View className="flex-row items-center justify-between border-t border-neutral-200 bg-white px-4 py-3 dark:border-neutral-700 dark:bg-neutral-800">
      <Pressable
        onPress={onPrev}
        disabled={isFirst}
        className={`flex-row items-center rounded-2xl px-5 py-3 ${
          isFirst
            ? 'bg-neutral-200 dark:bg-neutral-700'
            : 'bg-neutral-100 dark:bg-neutral-700'
        }`}
        hitSlop={4}
      >
        <Text
          className={`text-sm font-medium ${isFirst ? 'text-neutral-400' : 'text-[#202244] dark:text-white'}`}
        >
          {'< Trước'}
        </Text>
      </Pressable>

      <View className="flex-row items-center gap-2">
        <Pressable
          onPress={onReview}
          className="size-11 items-center justify-center rounded-2xl bg-neutral-100 dark:bg-neutral-700"
          hitSlop={4}
        >
          <Icon name="list-check-2" size={20} color="#202244" />
        </Pressable>
        <Pressable
          onPress={onMute}
          className="size-11 items-center justify-center rounded-2xl bg-neutral-100 dark:bg-neutral-700"
          hitSlop={4}
        >
          <Icon
            name={isMuted ? 'volume-mute-line' : 'volume-up-line'}
            size={20}
            color={isMuted ? colors.brand.primary : '#94A3B8'}
          />
        </Pressable>
        <Pressable
          onPress={onBookmark}
          className="size-11 items-center justify-center rounded-2xl bg-neutral-100 dark:bg-neutral-700"
          hitSlop={4}
        >
          <Icon
            name={isBookmarked ? 'bookmark-3-fill' : 'bookmark-3-line'}
            size={20}
            color={isBookmarked ? colors.brand.primary : '#94A3B8'}
          />
        </Pressable>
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
