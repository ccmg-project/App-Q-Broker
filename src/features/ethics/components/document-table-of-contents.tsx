import type { BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import type { IconName } from 'react-native-remix-icon';
import type { EthicsDataset, VirtualPage } from '../types';
import {
  BottomSheetBackdrop,

  BottomSheetModal,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import * as React from 'react';
import { useCallback, useMemo } from 'react';

import { Pressable, View } from 'react-native';
import Icon from 'react-native-remix-icon';
import { Text } from '@/components/ui/text';

import { translate } from '@/lib/i18n';

type DocumentTableOfContentsProps = {
  dataset: EthicsDataset;
  virtualPages: VirtualPage[];
  currentPage: number;
  onSelectPage: (pageIndex: number) => void;
};

function renderBackdrop(props: BottomSheetBackdropProps) {
  return <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} opacity={0.45} />;
}

/**
 * Bottom sheet Mục lục / Phụ lục - dùng @gorhom/bottom-sheet (tương đương Sheet của zmp-ui).
 *
 * Component cha (screen) quản lý `visible` thông qua việc present/dismiss ref.
 */
export function DocumentTableOfContents({ ref, dataset, virtualPages, currentPage, onSelectPage }: DocumentTableOfContentsProps & { ref?: React.RefObject<BottomSheetModal | null> }) {
  const snapPoints = useMemo(() => ['70%'], []);

  const activePage = virtualPages[currentPage];

  const handleSelect = useCallback(
    (pageIndex: number) => {
      onSelectPage(pageIndex);
      (ref as React.RefObject<BottomSheetModal>)?.current?.dismiss();
    },
    [onSelectPage, ref],
  );

  return (
    <BottomSheetModal
      ref={ref}
      snapPoints={snapPoints}
      backdropComponent={renderBackdrop}
      enablePanDownToClose
      handleIndicatorStyle={{ backgroundColor: '#d1d5db', width: 40 }}
    >
      <BottomSheetScrollView
        contentContainerClassName="px-5 pb-6"
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-4 flex-row items-center justify-between border-b border-gray-200 pb-2">
          <View className="flex-row items-center gap-1.5">
            <Icon name={'bookmark-line' as IconName} size={18} color="#059669" />
            <Text className="text-[13px] font-bold tracking-wider text-gray-800 uppercase">
              {translate('ethics.toc.appendix')}
            </Text>
          </View>
          <Pressable
            onPress={() => (ref as React.RefObject<BottomSheetModal>)?.current?.dismiss()}
            className="p-1 active:opacity-60"
          >
            <Icon name={'close-line' as IconName} size={20} color="#9ca3af" />
          </Pressable>
        </View>

        <View className="gap-4">
          {/* Trang bìa */}
          {(() => {
            const isCoverActive = activePage?.type === 'cover';
            return (
              <Pressable
                onPress={() => handleSelect(0)}
                className={`flex-row items-baseline justify-between border-b border-gray-100 py-1.5 active:opacity-60 ${
                  isCoverActive ? 'text-emerald-700' : ''
                }`}
              >
                <View className="max-w-[70%] flex-row items-center gap-2">
                  <Icon
                    name={'file-text-line' as IconName}
                    size={16}
                    color={isCoverActive ? '#059669' : '#9ca3af'}
                  />
                  <Text
                    className={`text-[12.5px] ${
                      isCoverActive ? 'font-bold text-emerald-800' : 'text-gray-700'
                    }`}
                    numberOfLines={1}
                  >
                    VPEC 2025 dành cho Sàn giao dịch BĐS
                  </Text>
                </View>
                <View
                  className={`mx-2 h-3.5 flex-1 border-b border-dashed ${
                    isCoverActive ? 'border-emerald-300' : 'border-gray-200'
                  }`}
                />
                <Text
                  className={`shrink-0 font-mono text-[12px] ${
                    isCoverActive ? 'font-bold text-emerald-800' : 'text-gray-400'
                  }`}
                >
                  {translate('ethics.page')}
                  {' '}
                  1
                </Text>
              </Pressable>
            );
          })()}

          {/* Danh sách chương */}
          {dataset.chapters.map((chap) => {
            const isChapterActive
              = activePage?.type === 'chapter'
                && activePage?.chapterNumber === chap.chapterNumber;
            const firstVirtualPageIndex = virtualPages.findIndex(
              p =>
                p.type === 'chapter' && p.chapterNumber === chap.chapterNumber,
            );
            const pageDisplayNumber = firstVirtualPageIndex + 1;

            return (
              <Pressable
                key={chap.id}
                onPress={() => firstVirtualPageIndex !== -1 && handleSelect(firstVirtualPageIndex)}
                className={`flex-row items-baseline justify-between border-b border-gray-100 py-1 active:opacity-60 ${
                  isChapterActive ? '' : ''
                }`}
              >
                <View className="max-w-[75%] flex-row items-center gap-2">
                  <View
                    className={`size-1.5 shrink-0 self-center rounded-full ${
                      isChapterActive ? 'bg-emerald-600' : 'bg-gray-300'
                    }`}
                  />
                  <View className="min-w-0 flex-1">
                    <Text
                      className={`text-[12px] ${
                        isChapterActive
                          ? 'font-extrabold text-emerald-900'
                          : 'text-gray-800'
                      }`}
                      numberOfLines={1}
                    >
                      {chap.title}
                    </Text>
                    <Text
                      className={`mt-0.5 text-[10px] ${
                        isChapterActive ? 'font-medium text-emerald-600' : 'text-gray-400'
                      }`}
                    >
                      {translate('ethics.toc.rulesCount', { count: chap.rules.length })}
                    </Text>
                  </View>
                </View>
                <View
                  className={`mx-2 h-3.5 flex-1 border-b border-dashed ${
                    isChapterActive ? 'border-emerald-300' : 'border-gray-200'
                  }`}
                />
                <Text
                  className={`shrink-0 font-mono text-[12px] ${
                    isChapterActive ? 'font-extrabold text-emerald-800' : 'text-gray-400'
                  }`}
                >
                  {translate('ethics.page')}
                  {' '}
                  {pageDisplayNumber}
                </Text>
              </Pressable>
            );
          })}

          {/* Phụ lục điều cấm */}
          {(() => {
            const isProhibitedActive = activePage?.type === 'prohibited';
            const firstProhibitedPageIndex = virtualPages.findIndex(
              p => p.type === 'prohibited',
            );
            const pageDisplayNumber = firstProhibitedPageIndex + 1;

            return (
              <View className="mt-3 border-t border-gray-200 pt-2">
                <Pressable
                  onPress={() =>
                    firstProhibitedPageIndex !== -1
                    && handleSelect(firstProhibitedPageIndex)}
                  className="flex-row items-baseline justify-between py-2 active:opacity-60"
                >
                  <View className="max-w-[75%] flex-row items-center gap-2">
                    <Icon
                      name={'alert-line' as IconName}
                      size={18}
                      color={isProhibitedActive ? '#e11d48' : 'rgba(225,29,72,0.7)'}
                    />
                    <View className="min-w-0 flex-1">
                      <Text
                        className={`text-[12px] tracking-wider uppercase ${
                          isProhibitedActive
                            ? 'font-extrabold text-rose-950'
                            : 'font-bold text-rose-900'
                        }`}
                      >
                        {translate('ethics.toc.prohibitedCount', {
                          count: dataset.prohibitedCount,
                        })}
                      </Text>
                      <Text
                        className={`mt-0.5 text-[9.5px] ${
                          isProhibitedActive ? 'text-rose-700' : 'text-rose-600/70'
                        }`}
                      >
                        {translate('ethics.toc.prohibitedSubtitle')}
                      </Text>
                    </View>
                  </View>
                  <View
                    className={`mx-2 h-3.5 flex-1 border-b border-dashed ${
                      isProhibitedActive ? 'border-rose-300' : 'border-gray-200'
                    }`}
                  />
                  <Text
                    className={`shrink-0 font-mono text-[12px] ${
                      isProhibitedActive ? 'font-extrabold text-rose-900' : 'text-rose-700'
                    }`}
                  >
                    {translate('ethics.page')}
                    {' '}
                    {pageDisplayNumber}
                  </Text>
                </Pressable>
              </View>
            );
          })()}
        </View>
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
}

DocumentTableOfContents.displayName = 'DocumentTableOfContents';
