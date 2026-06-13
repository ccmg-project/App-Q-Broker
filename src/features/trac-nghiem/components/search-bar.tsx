import * as React from 'react';
import { TextInput, View } from 'react-native';
import { Search } from '@/components/ui/icons';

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
      <Search />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#a3a3a3"
        className="flex-1 text-sm text-neutral-800 dark:text-white"
        style={{ padding: 0, marginLeft: 8 }}
        returnKeyType="search"
      />
    </View>
  );
}
