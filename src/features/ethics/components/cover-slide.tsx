import type { EthicsDataset } from '../types';
import * as React from 'react';

import { View } from 'react-native';

import { Text } from '@/components/ui/text';

import { WordCardLayout } from './word-card-layout';

type CoverSlideProps = {
  dataset: EthicsDataset;
  pageIndex: number;
  totalPages: number;
};

/**
 * Trang bìa của bộ quy tắc - logo VARS + tiêu đề + số liệu thống kê.
 */
export const CoverSlide: React.FC<CoverSlideProps> = ({
  dataset,
  pageIndex,
  totalPages,
}) => {
  return (
    <WordCardLayout pageIndex={pageIndex} totalPages={totalPages}>
      <View className="flex-1 items-center justify-center gap-3 py-6">
        <View className="mb-2 border border-gray-800 px-4 py-1">
          <Text className="text-center text-[10px] font-extrabold tracking-[0.2em] text-gray-800">
            VARS
          </Text>
        </View>

        <View className="items-center">
          <Text className="text-center text-[10px] font-extrabold tracking-wider text-gray-900 uppercase">
            BỘ QUY TẮC ĐẠO ĐỨC VÀ ỨNG XỬ
          </Text>
          <Text className="mt-0.5 text-center text-[10px] font-extrabold tracking-wider text-gray-900 uppercase">
            NGHỀ NGHIỆP MÔI GIỚI BẤT ĐỘNG SẢN VIỆT NAM
          </Text>
          <Text className="mt-1 text-center text-xs font-black tracking-widest text-gray-900 uppercase">
            VPEC 2025
          </Text>
          <View className="my-3 flex-row items-center justify-center gap-1.5">
            <View className="h-[0.5px] max-w-[40px] flex-1 bg-gray-400" />
            <Text className="text-[8px] text-gray-500">❖</Text>
            <View className="h-[0.5px] max-w-[40px] flex-1 bg-gray-400" />
          </View>
          <Text className="text-center text-[11px] leading-relaxed font-semibold text-gray-700 uppercase">
            {dataset.targetGroup === 'broker'
              ? 'Dành cho Nhà Môi Giới BĐS'
              : 'Dành cho Sàn Giao Dịch BĐS'}
          </Text>
        </View>

        <View className="mt-2 border border-gray-200 px-6 py-3">
          <Text className="mb-1 text-center text-[10px] tracking-widest text-gray-500 uppercase">
            Bao gồm
          </Text>
          <Text className="text-center text-[13px] font-bold text-gray-800">
            {dataset.chaptersCount}
            {' '}
            Chương ·
            {dataset.rulesCount}
            {' '}
            Quy Tắc
          </Text>
          <Text className="mt-1 text-center text-[10px] text-gray-500">
            và
            {' '}
            {dataset.prohibitedCount}
            {' '}
            Điều Không Được Làm
          </Text>
        </View>
      </View>
    </WordCardLayout>
  );
};
