import * as React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Pressable, Text, View } from '@/components/ui';
import { Bookmark, Speaker } from '@/components/ui/icons';

type LuyenTapNavBarProps = {
  currentIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onToggleList?: () => void;
  bookmarked?: boolean;
  onBookmark?: () => void;
};

export function LuyenTapNavBar({
  currentIndex,
  onPrev,
  onNext,
  onToggleList,
  bookmarked,
  onBookmark,
}: LuyenTapNavBarProps) {
  const insets = useSafeAreaInsets();
  const isFirst = currentIndex === 0;

  return (
    <View
      className="absolute inset-x-0 bottom-0 flex-row items-center justify-between border-t border-neutral-200 bg-[#eef3f8] px-4 dark:border-neutral-700 dark:bg-neutral-900"
      style={{ paddingBottom: insets.bottom + 8, paddingTop: 10 }}
    >
      {/* Prev */}
      <Pressable
        onPress={onPrev}
        disabled={isFirst}
        className={`flex-row items-center rounded-2xl px-5 py-3 ${
          isFirst
            ? 'bg-neutral-200 dark:bg-neutral-700'
            : 'bg-[#dce9f5] dark:bg-neutral-700'
        }`}
        hitSlop={4}
      >
        <Text
          className={`text-sm font-medium ${
            isFirst ? 'text-neutral-400' : 'text-[#2E3C4B] dark:text-white'
          }`}
        >
          {'< Prev'}
        </Text>
      </Pressable>

      {/* Center icons */}
      <View className="flex-row items-center gap-2">
        <Pressable
          onPress={onToggleList}
          className="size-11 items-center justify-center rounded-2xl bg-[#dce9f5] dark:bg-neutral-700"
          hitSlop={4}
        >
          <Text className="text-base text-[#2E3C4B] dark:text-white">☰</Text>
        </Pressable>

        <Pressable
          className="size-11 items-center justify-center rounded-2xl bg-[#dce9f5] dark:bg-neutral-700"
          hitSlop={4}
        >
          <Speaker color="#4a7eab" width={20} height={20} />
        </Pressable>

        <Pressable
          onPress={onBookmark}
          className="size-11 items-center justify-center rounded-2xl bg-[#dce9f5] dark:bg-neutral-700"
          hitSlop={4}
        >
          <Bookmark
            color={bookmarked ? '#4a7eab' : '#94a3b8'}
            width={20}
            height={20}
          />
        </Pressable>
      </View>

      {/* Next — always enabled; screen handles last-question logic */}
      <Pressable
        onPress={onNext}
        className="flex-row items-center rounded-2xl bg-[#dce9f5] px-5 py-3 dark:bg-neutral-700"
        hitSlop={4}
      >
        <Text className="text-sm font-medium text-[#2E3C4B] dark:text-white">
          {'Next >'}
        </Text>
      </Pressable>
    </View>
  );
}
