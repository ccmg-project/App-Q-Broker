import * as React from 'react';
import { TextInput, View } from 'react-native';
import { Text } from '@/components/ui';

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
};

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Tìm theo tên đề thi...',
}: SearchBarProps) {
  return (
    <View className="mx-4 mt-4 flex-row items-center rounded-xl border border-neutral-200 bg-white px-3 py-2.5 dark:border-neutral-700 dark:bg-neutral-800">
      {/* Search icon */}
      <Text className="mr-2 text-base text-neutral-400">🔍</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#a3a3a3"
        className="flex-1 text-sm text-neutral-800 dark:text-white"
        style={{ padding: 0 }}
        returnKeyType="search"
      />
    </View>
  );
}
