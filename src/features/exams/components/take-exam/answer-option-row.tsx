import type { AnswerOption } from '../../types';

import * as React from 'react';
import { Pressable, Text, View } from '@/components/ui';
import { Speaker } from '@/components/ui/icons';

type AnswerOptionRowProps = {
  option: AnswerOption;
  selected: boolean;
  onPress: () => void;
};

export function AnswerOptionRow({ option, selected, onPress }: AnswerOptionRowProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`mb-3 flex-row items-center rounded-2xl bg-white px-4 py-4 dark:bg-neutral-800 ${
        selected ? 'border-2 border-[#4a7eab]' : 'border border-transparent'
      }`}
    >
      <View
        className={`mr-4 size-9 items-center justify-center rounded-full ${
          selected ? 'bg-[#4a7eab]' : 'bg-[#dce9f5]'
        }`}
      >
        <Text className={`text-sm font-bold ${selected ? 'text-white' : 'text-[#2E3C4B]'}`}>
          {option.key}
        </Text>
      </View>
      <Text className="flex-1 text-sm text-neutral-800 dark:text-white">{option.text}</Text>
      <Pressable className="ml-2 p-1" hitSlop={8}>
        <Text className="text-base text-neutral-400">
          <Speaker />
        </Text>
      </Pressable>
    </Pressable>
  );
}
