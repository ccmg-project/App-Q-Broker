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
  placeholder = 'Tìm danh mục hoặc nội dung...',
}: SearchBarProps) {
  return (
    <View className="mx-4 flex-row items-center rounded-2xl border border-neutral-200 bg-white px-4 py-4 dark:border-neutral-600 dark:bg-neutral-800">
      <Search />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#a3a3a3"
        style={{ flex: 1, padding: 0, fontSize: 16, color: '#262626', marginLeft: 10 }}
        returnKeyType="search"
      />
    </View>
  );
}
