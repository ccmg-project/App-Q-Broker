import * as React from 'react';
import { TextInput, View } from 'react-native';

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
    <View className="mx-4 flex-row items-center rounded-full border border-[#c8ddef] bg-white px-4 py-3 dark:border-neutral-600 dark:bg-neutral-800">
      <SearchIcon />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#a3a3a3"
        style={{ flex: 1, padding: 0, fontSize: 14, color: '#262626', marginLeft: 10 }}
        returnKeyType="search"
      />
    </View>
  );
}

/** Magnifier icon built from RN primitives – no SVG dependency needed */
function SearchIcon() {
  return (
    <View
      style={{
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 2,
        borderColor: '#4a7eab',
      }}
    >
      {/* Magnifier handle */}
      <View
        style={{
          position: 'absolute',
          bottom: -6,
          right: -5,
          width: 2.5,
          height: 7,
          backgroundColor: '#4a7eab',
          borderRadius: 2,
          transform: [{ rotate: '45deg' }],
        }}
      />
    </View>
  );
}
