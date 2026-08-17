import type { VirtualPage } from '../types';
import * as React from 'react';

import { ScrollView, View } from 'react-native';

import { Text } from '@/components/ui/text';

import { WordCardLayout } from './word-card-layout';

type ChapterSlideProps = {
  chapter: VirtualPage;
  pageIndex: number;
  totalPages: number;
};

/**
 * Slide hiển thị 1 chương đầy đủ - bên trong dùng ScrollView dọc
 * để cuộn qua các quy tắc.
 */
export const ChapterSlide: React.FC<ChapterSlideProps> = ({
  chapter,
  pageIndex,
  totalPages,
}) => {
  return (
    <WordCardLayout pageIndex={pageIndex} totalPages={totalPages}>
      <View className="mb-2 items-center">
        <Text className="text-center text-[11px] leading-snug font-extrabold tracking-wide text-gray-900 uppercase">
          {chapter.chapterTitle || chapter.chapterNumber}
        </Text>
        <View className="mt-1.5 flex-row items-center gap-1.5">
          <View className="h-px flex-1 bg-gray-800" />
          <View className="h-px flex-1 bg-gray-800" />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1"
        contentContainerClassName="pb-2"
      >
        <View className="gap-4">
          {(chapter.rules ?? []).map(rule => (
            <View key={rule.id}>
              {!rule.isContinued && (
                <Text className="text-[12.5px] leading-snug font-bold text-gray-900">
                  {rule.code}
                  .
                  {rule.title}
                </Text>
              )}
              <View className={`gap-1 pl-3 ${rule.isContinued ? '' : 'mt-1'}`}>
                {rule.content.split('\n').map((line, lineIdx) => (
                  <Text
                    key={lineIdx}
                    className="text-justify text-[11.5px] leading-relaxed text-gray-700"
                  >
                    {line}
                  </Text>
                ))}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </WordCardLayout>
  );
};
