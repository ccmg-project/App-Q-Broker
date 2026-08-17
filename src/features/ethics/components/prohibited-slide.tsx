import type { EthicsDataset, VirtualPage } from '../types';
import * as React from 'react';

import { ScrollView, View } from 'react-native';

import { Text } from '@/components/ui/text';

import { WordCardLayout } from './word-card-layout';

type ProhibitedSlideProps = {
  dataset: EthicsDataset;
  page: VirtualPage;
  pageIndex: number;
  totalPages: number;
};

/**
 * Slide hiển thị phụ lục các điều cấm.
 */
export const ProhibitedSlide: React.FC<ProhibitedSlideProps> = ({
  dataset,
  page,
  pageIndex,
  totalPages,
}) => {
  return (
    <WordCardLayout pageIndex={pageIndex} totalPages={totalPages}>
      <View className="mb-4 items-center">
        <Text className="mb-1 text-center text-[10px] tracking-widest text-gray-500 uppercase">
          Phụ lục
        </Text>
        <Text className="text-center text-sm font-extrabold tracking-wide text-gray-900 uppercase">
          {dataset.prohibitedCount}
          {' '}
          ĐIỀU KHÔNG ĐƯỢC LÀM
        </Text>
        <View className="mt-1.5 flex-row items-center justify-center gap-1.5">
          <View className="h-px max-w-[50px] flex-1 bg-gray-900" />
          <View className="h-px max-w-[50px] flex-1 bg-gray-900" />
        </View>
        <Text className="mt-1.5 text-center text-[10px] text-gray-500 italic">
          {dataset.targetGroup === 'broker'
            ? 'Nhà môi giới BĐS nghiêm cấm thực hiện'
            : 'Sàn giao dịch BĐS nghiêm cấm thực hiện'}
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1"
        contentContainerClassName="pb-2"
      >
        <View className="gap-3">
          {(page.prohibitedActions ?? []).map(action => (
            <View key={action.id} className="pl-1">
              <Text className="text-[12px] leading-snug font-bold text-gray-900">
                {action.order}
                .
                {action.title}
              </Text>
              {action.description && (
                <Text className="mt-0.5 pl-3 text-justify text-[11px] leading-relaxed text-gray-600">
                  {action.description}
                </Text>
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </WordCardLayout>
  );
};
