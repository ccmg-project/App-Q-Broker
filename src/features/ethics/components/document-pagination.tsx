import type { IconName } from 'react-native-remix-icon';
import * as React from 'react';
import { Pressable, View } from 'react-native';
import Icon from 'react-native-remix-icon';

import { Text } from '@/components/ui/text';
import { translate } from '@/lib/i18n';

type DocumentPaginationProps = {
  currentPage: number;
  totalPages: number;
  globalPage: number;
  totalCombinedPages: number;
  onPageChange: (globalPage: number) => void;
  onOpenToc: () => void;
  showTocIcon?: boolean;
};

/**
 * Thanh phân trang cục bộ + nút mở Mục lục + nút prev/next.
 */
export const DocumentPagination: React.FC<DocumentPaginationProps> = ({
  currentPage,
  totalPages,
  globalPage,
  totalCombinedPages,
  onPageChange,
  onOpenToc,
  showTocIcon = true,
}) => {
  const isFirstPage = globalPage === 0;
  const isLastPage = globalPage === totalCombinedPages - 1;

  return (
    <View className="flex-row items-center justify-between gap-2.5 bg-[#B8B8B8] px-4 py-3">
      <Pressable
        onPress={() => !isFirstPage && onPageChange(globalPage - 1)}
        disabled={isFirstPage}
        style={{ flex: 1.1 }}
        className={`h-10 flex-row items-center justify-center gap-1 rounded-full px-3 ${
          isFirstPage ? 'bg-white/20' : 'bg-white active:scale-95'
        }`}
      >
        <Icon
          name={'arrow-left-s-line' as IconName}
          size={20}
          color={isFirstPage ? 'rgba(255,255,255,0.3)' : '#374151'}
        />
        <Text
          className={`pr-1 text-[11px] font-bold whitespace-nowrap ${
            isFirstPage ? 'text-white/30' : 'text-gray-700'
          }`}
        >
          {translate('ethics.prev')}
        </Text>
      </Pressable>

      {showTocIcon
        ? (
            <Pressable
              onPress={onOpenToc}
              style={{ flex: 1.8 }}
              className="h-10 flex-row items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/20 px-4 active:scale-95"
            >
              <Icon name={'list-unordered' as IconName} size={14} color="rgba(255,255,255,0.9)" />
              <Text className="text-[11.5px] font-extrabold tracking-wider whitespace-nowrap text-white">
                {translate('ethics.page')}
                {' '}
                {currentPage + 1}
                {' / '}
                {totalPages}
              </Text>
            </Pressable>
          )
        : (
            <View
              style={{ flex: 1.8 }}
              className="h-10 flex-row items-center justify-center rounded-full border border-white/5 bg-white/10 px-4"
            >
              <Text className="text-[11.5px] font-extrabold tracking-wider whitespace-nowrap text-white/80">
                {translate('ethics.page')}
                {' '}
                {currentPage + 1}
                {' / '}
                {totalPages}
              </Text>
            </View>
          )}

      <Pressable
        onPress={() => !isLastPage && onPageChange(globalPage + 1)}
        disabled={isLastPage}
        style={{ flex: 1.1 }}
        className={`h-10 flex-row items-center justify-center gap-1 rounded-full px-3 ${
          isLastPage ? 'bg-white/20' : 'bg-white active:scale-95'
        }`}
      >
        <Text
          className={`pl-1 text-[11px] font-bold whitespace-nowrap ${
            isLastPage ? 'text-white/30' : 'text-gray-700'
          }`}
        >
          {translate('ethics.next')}
        </Text>
        <Icon
          name={'arrow-right-s-line' as IconName}
          size={20}
          color={isLastPage ? 'rgba(255,255,255,0.3)' : '#374151'}
        />
      </Pressable>
    </View>
  );
};
