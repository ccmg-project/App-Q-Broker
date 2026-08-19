import * as React from 'react';
import { View } from 'react-native';

import { Image } from '@/components/ui/image';
import { Text } from '@/components/ui/text';

import { WordCardLayout } from './word-card-layout';

type ForewordSlideProps = {
  pageIndex: number;
  totalPages: number;
  paragraphs?: string[];
  showImage?: boolean;
  imageMode?: 'both' | 'img1' | 'img2';
};

const GALLERY = [
  {
    src: require('../../../../assets/ethics/agencies.webp'),
    caption:
      'Hình 1: Trao chứng nhận VPEC 2025 tại diễn đàn định hình chuẩn mực phát triển bền vững cho bất động sản Việt Nam.',
  },
  {
    src: require('../../../../assets/ethics/agencies-2.webp'),
    caption:
      'Hình 2: Trao chứng nhận VPEC 2024 tại Lễ kỷ niệm 10 năm thành lập VARS.',
  },
];

/**
 * Slide hiển thị thư ngỏ Lời nói đầu.
 */
export const ForewordSlide: React.FC<ForewordSlideProps> = ({
  pageIndex,
  totalPages,
  paragraphs = [],
  showImage = false,
  imageMode = 'both',
}) => {
  return (
    <WordCardLayout pageIndex={pageIndex} totalPages={totalPages}>
      {pageIndex === 0 && (
        <>
          <View className="mb-5 items-center">
            <Text className="text-center text-[10px] font-extrabold tracking-wider text-gray-900 uppercase">
              BỘ QUY TẮC ĐẠO ĐỨC VÀ ỨNG XỬ
            </Text>
            <Text className="mt-0.5 text-center text-[10px] font-extrabold tracking-wider text-gray-900 uppercase">
              NGHỀ NGHIỆP MÔI GIỚI BẤT ĐỘNG SẢN VIỆT NAM
            </Text>
            <Text className="mt-1 text-center text-xs font-black tracking-widest text-gray-900 uppercase">
              VPEC 2025
            </Text>
            <View className="mx-auto mt-2 max-w-[100px] flex-row items-center justify-center gap-1">
              <View className="h-[0.5px] flex-1 bg-gray-300" />
              <View className="h-[0.5px] flex-1 bg-gray-300" />
            </View>
          </View>

          <View className="mb-4 items-center">
            <Text className="text-center text-xs font-extrabold tracking-wide text-gray-900 uppercase">
              LỜI NÓI ĐẦU
            </Text>
            <View className="mt-1.5 flex-row items-center justify-center gap-1.5">
              <View className="h-px max-w-[50px] flex-1 bg-gray-900" />
              <View className="h-px max-w-[50px] flex-1 bg-gray-900" />
            </View>
          </View>
        </>
      )}

      {paragraphs.length > 0 && (
        <View className="gap-3">
          {paragraphs.map((p, idx) => (
            <Text
              key={idx}
              className="text-justify indent-4 text-[11px] leading-relaxed text-gray-700"
            >
              {p}
            </Text>
          ))}
        </View>
      )}

      {showImage && (
        <View className="mt-3 flex-1 items-center gap-2.5 overflow-hidden">
          {(imageMode === 'both' || imageMode === 'img1') && (
            <View className="w-full items-center">
              <Image
                source={GALLERY[0]!.src}
                className="mx-auto aspect-video max-h-[135px] w-full rounded-sm"
                contentFit="cover"
              />
              <Text className="mt-1 shrink-0 text-center text-[10px] leading-snug text-gray-500 italic">
                {GALLERY[0]!.caption}
              </Text>
            </View>
          )}

          {(imageMode === 'both' || imageMode === 'img2') && (
            <View className="w-full items-center">
              <Image
                source={GALLERY[1]!.src}
                className="mx-auto aspect-video max-h-[135px] w-full rounded-sm"
                contentFit="cover"
              />
              <Text className="mt-1 shrink-0 text-center text-[10px] leading-snug text-gray-500 italic">
                {GALLERY[1]!.caption}
              </Text>
            </View>
          )}
        </View>
      )}
    </WordCardLayout>
  );
};
