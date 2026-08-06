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
      className="overflow-hidden rounded-2xl shadow-sm"
    >
      {/* Image fills the entire box across screen sizes */}
      <Image
        source={{ uri: item.image }}
        contentFit="cover"
        className="absolute inset-0 size-full"
      />

      {/* Dark overlay for legible white text */}
      <View className="absolute inset-0 bg-black/40" />

      {/* GRESA badge */}
      <View className="absolute top-3 left-3 rounded-md bg-black/60 px-3 py-1">
        <Text className="text-xs font-bold tracking-wider text-white">
          {item.badge}
        </Text>
      </View>

      {/* Content overlaid on the image */}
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
