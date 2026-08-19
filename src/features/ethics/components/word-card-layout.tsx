import * as React from 'react';
import { View } from 'react-native';

import { Image } from '@/components/ui/image';
import { Text } from '@/components/ui/text';

import varsLogo from '../../../../assets/var-gresa/Logo_VARS_KVMN.png';
import vnreaLogo from '../../../../assets/var-gresa/Logo_VNREA_TH.png';

type WordCardLayoutProps = {
  children: React.ReactNode;
  pageIndex: number;
  totalPages: number;
  isActive?: boolean;
};

/**
 * Khung giấy trắng giả lập tài liệu Word dùng chung cho mọi slide.
 * - Header: 2 logo VARS + VNREA.
 * - Body: children.
 * - Footer: số trang "Trang X / Y".
 */
export const WordCardLayout: React.FC<WordCardLayoutProps> = ({
  children,
  pageIndex,
  totalPages,
  isActive = true,
}) => {
  return (
    <View
      className="mx-3 my-auto h-full max-h-[520px] flex-1 overflow-hidden rounded-sm bg-white"
      style={{
        shadowColor: '#000',
        shadowOpacity: isActive ? 0.22 : 0,
        shadowRadius: isActive ? 12 : 0,
        shadowOffset: { width: 0, height: 4 },
        elevation: isActive ? 6 : 0,
      }}
    >
      <View className="flex-1 flex-col px-5 pt-4 pb-3">
        <View className="mb-3 flex-row items-center justify-between border-b border-gray-300 pb-2">
          <Image
            source={vnreaLogo}
            className="h-8 shrink-0"
            style={{ width: 90 }}
            contentFit="contain"
          />
          <Image
            source={varsLogo}
            className="h-9 shrink-0"
            style={{ width: 90 }}
            contentFit="contain"
          />
        </View>

        <View className="flex-1 flex-col overflow-hidden">{children}</View>

        <View className="mt-auto items-center pt-3">
          <View className="flex-row items-center gap-2">
            <View className="h-[0.5px] flex-1 bg-gray-300" />
            <Text className="px-2 text-[9px] font-medium text-gray-400">
              — Trang
              {' '}
              {pageIndex + 1}
              {' '}
              /
              {' '}
              {totalPages}
              {' '}
              —
            </Text>
            <View className="h-[0.5px] flex-1 bg-gray-300" />
          </View>
        </View>
      </View>
    </View>
  );
};
