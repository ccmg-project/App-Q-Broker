import * as React from 'react';
import { TextInput, View } from 'react-native';

import { Text } from '@/components/ui';

type HistorySearchProps = {
  value: string;
  onChange: (text: string) => void;
};

/** Ô tìm kiếm theo tên đề thi. */
export function HistorySearch({ value, onChange }: HistorySearchProps) {
  return (
    <View className="mx-4 mt-4 flex-row items-center rounded-xl border border-neutral-200 bg-white px-3 py-2.5 dark:border-neutral-700 dark:bg-neutral-800">
      <Text className="text-sm text-neutral-400">🔍</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder="Tìm theo tên đề thi..."
        placeholderTextColor="#a3a3a3"
        className="flex-1 text-sm text-neutral-800 dark:text-white"
        style={{ padding: 0, marginLeft: 8 }}
        returnKeyType="search"
      />
    </View>
  );
}
