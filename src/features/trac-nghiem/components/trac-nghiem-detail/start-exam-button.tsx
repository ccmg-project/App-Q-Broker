import * as React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Pressable, Text, View } from '@/components/ui';

type StartExamButtonProps = {
  onPress: () => void;
};

export function StartExamButton({ onPress }: StartExamButtonProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="absolute right-0 bottom-0 left-0 border-t border-neutral-200 bg-white px-4 dark:border-neutral-700 dark:bg-neutral-800"
      style={{ paddingBottom: insets.bottom + 12, paddingTop: 12 }}
    >
      <Pressable
        onPress={onPress}
        className="items-center justify-center rounded-2xl bg-[#c8d8ea] py-4"
      >
        <Text className="text-base font-semibold text-[#2E3C4B]">Bắt đầu làm bài</Text>
      </Pressable>
    </View>
  );
}
