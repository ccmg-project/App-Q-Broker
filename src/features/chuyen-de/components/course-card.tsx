import type { Course } from '../types';

import * as React from 'react';

import { Image, Pressable, Text, View } from '@/components/ui';

export function CourseCard({
  item,
  onPress,
}: {
  item: Course;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{ aspectRatio: 2 }}
      className="mx-4 mb-4 overflow-hidden rounded-2xl shadow-sm"
    >
      {/* Ảnh nền lấp đầy toàn bộ box trên mọi kích thước màn hình */}
      <Image
        source={item.image}
        contentFit="cover"
        className="absolute inset-0 size-full"
      />

      {/* Lớp phủ tối để chữ trắng dễ đọc */}
      <View className="absolute inset-0 bg-black/40" />

      {/* Badge GRESA */}
      <View className="absolute top-3 left-3 rounded-md bg-black/60 px-3 py-1">
        <Text className="text-xs font-bold tracking-wider text-white">
          {item.badge}
        </Text>
      </View>

      {/* Nội dung đè lên ảnh */}
      <View className="absolute inset-x-0 bottom-0 p-4">
        <Text className="mb-1 text-xs font-semibold tracking-widest text-neutral-200 uppercase">
          {item.category}
        </Text>
        <Text
          className="mb-3 text-lg font-bold text-white"
          numberOfLines={2}
        >
          {item.name}
        </Text>
        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-neutral-200">
            •
            {' '}
            {item.level}
            {'   '}
            •
            {' '}
            {item.language}
          </Text>
          {item.isFree && (
            <Text className="text-sm font-bold text-white">FREE</Text>
          )}
        </View>
      </View>
    </Pressable>
  );
}
