import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import type { IconName } from 'react-native-remix-icon';
import type { EthicsDataset, EthicsTargetGroup, VirtualPage } from './types';
import { useRouter } from 'expo-router';
import * as React from 'react';
import { useMemo, useRef, useState } from 'react';
import { ActivityIndicator, useColorScheme, View } from 'react-native';

import PagerView from 'react-native-pager-view';
import Icon from 'react-native-remix-icon';
import {
  FocusAwareStatusBar,
  Pressable,
  Text,
} from '@/components/ui';

import {
  ChapterSlide,
  CoverSlide,
  DocumentHeader,
  DocumentPagination,
  DocumentTableOfContents,
  ForewordSlide,
  ProhibitedSlide,
} from '@/features/ethics/components';
import { translate } from '@/lib/i18n';
import {
  AGENCY_ETHICS_DATA,
  BROKER_ETHICS_DATA,
  FOREWORD_ETHICS_DATA,
} from './data/ethics-data';
import { calculateDynamicPagination } from './use-dynamic-pagination';

/**
 * Trang hiển thị nội dung chi tiết bộ quy tắc đạo đức nghề nghiệp VPEC tích hợp phân trang động.
 *
 * Khác biệt so với bản gốc (Zalo Mini App - react-router-dom + zmp-ui + Swiper):
 * - Dùng `expo-router` thay cho `react-router-dom` (useRouter + router.back()).
 * - Dùng `react-native-pager-view` thay cho `swiper/react` (PagerView API tương đương Swiper).
 * - Dùng `react-native` primitives + NativeWind thay cho `zmp-ui`.
 * - Phân trang: 1 chương = 1 page trong PagerView, nội dung cuộn dọc bằng ScrollView.
 *   (Bản gốc đo chiều cao bằng DOM ẩn, không khả thi trên React Native.)
 * - Bottom sheet dùng `@gorhom/bottom-sheet` (đã có sẵn) thay cho `Sheet` của zmp-ui.
 */
export function EthicsScreen() {
  const isDark = useColorScheme() === 'dark';
  const router = useRouter();
  const pagerRef = useRef<PagerView>(null);
  const tocRef = useRef<BottomSheetModal>(null);

  const [globalPage, setGlobalPage] = useState<number>(0);

  // Cache các trang ảo của từng phân đoạn (data tĩnh) - tính 1 lần bằng useMemo.
  const forewordPages = useMemo<VirtualPage[]>(
    () => calculateDynamicPagination(FOREWORD_ETHICS_DATA),
    [],
  );
  const brokerPages = useMemo<VirtualPage[]>(
    () => calculateDynamicPagination(BROKER_ETHICS_DATA),
    [],
  );
  const agencyPages = useMemo<VirtualPage[]>(
    () => calculateDynamicPagination(AGENCY_ETHICS_DATA),
    [],
  );

  // Offset để chuyển đổi giữa global page index và local page index.
  const offsets = useMemo(
    () => ({
      broker: forewordPages.length,
      agency: forewordPages.length + brokerPages.length,
    }),
    [forewordPages.length, brokerPages.length],
  );

  const combinedPages = useMemo<VirtualPage[]>(
    () => [...forewordPages, ...brokerPages, ...agencyPages],
    [forewordPages, brokerPages, agencyPages],
  );

  // Derive targetGroup & currentPage từ globalPage (pure computation, không cần state).
  const { targetGroup, currentPage } = useMemo(() => {
    const { broker, agency } = offsets;
    if (globalPage < broker)
      return { targetGroup: 'foreword' as EthicsTargetGroup, currentPage: globalPage };
    if (globalPage < agency)
      return { targetGroup: 'broker' as EthicsTargetGroup, currentPage: globalPage - broker };
    return { targetGroup: 'agency' as EthicsTargetGroup, currentPage: globalPage - agency };
  }, [globalPage, offsets.broker, offsets.agency]);

  // Dataset hiện tại đang hiển thị (cho cover/toc slides cần thông tin này).
  const dataset: EthicsDataset = useMemo(() => {
    if (targetGroup === 'foreword')
      return FOREWORD_ETHICS_DATA;
    return targetGroup === 'broker' ? BROKER_ETHICS_DATA : AGENCY_ETHICS_DATA;
  }, [targetGroup]);

  // Local virtual pages cho TOC.
  const localVirtualPagesForTOC = useMemo<VirtualPage[]>(() => {
    if (targetGroup === 'foreword')
      return forewordPages;
    return targetGroup === 'broker' ? brokerPages : agencyPages;
  }, [targetGroup, forewordPages, brokerPages, agencyPages]);

  const handleTargetGroupChange = (group: EthicsTargetGroup) => {
    if (combinedPages.length === 0)
      return;
    let target = 0;
    if (group === 'broker')
      target = offsets.broker;
    if (group === 'agency')
      target = offsets.agency;
    pagerRef.current?.setPageWithoutAnimation(target);
    setGlobalPage(target);
  };

  const handlePageSelected = (e: { nativeEvent: { position: number } }) => {
    setGlobalPage(e.nativeEvent.position);
  };

  const handleLocalPageChange = (targetGlobalIndex: number) => {
    pagerRef.current?.setPage(targetGlobalIndex);
    setGlobalPage(targetGlobalIndex);
  };

  const handleTOCSelectPage = (localPage: number) => {
    const { broker, agency } = offsets;
    let target = localPage;
    if (targetGroup === 'broker')
      target = broker + localPage;
    if (targetGroup === 'agency')
      target = agency + localPage;
    pagerRef.current?.setPage(target);
    setGlobalPage(target);
  };

  const handleOpenToc = () => {
    if (targetGroup !== 'foreword')
      tocRef.current?.present();
  };

  const showTocIcon = targetGroup !== 'foreword';
  const isCalculating = combinedPages.length === 0;

  if (isCalculating) {
    return (
      <View className="flex-1 items-center justify-center bg-[#B8B8B8]">
        <FocusAwareStatusBar />
        <View className="h-[450px] w-[320px] items-center justify-center rounded-lg bg-white p-6 shadow-lg">
          <ActivityIndicator size="large" color="#2F5D8A" />
          <Text className="mt-4 text-sm font-bold text-gray-500">
            {translate('ethics.paginating')}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className="relative flex-1 bg-[#B8B8B8]">
      <FocusAwareStatusBar />

      <View className="flex-row items-center border-b border-neutral-200 bg-white px-2 pt-12 pb-2 dark:border-neutral-800 dark:bg-neutral-900">
        <Pressable
          onPress={() => router.back()}
          className="p-2"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Icon
            name={'arrow-go-back-line' as IconName}
            size={22}
            color={isDark ? '#FFFFFF' : '#000000'}
          />
        </Pressable>
        <Text className="flex-1 text-lg font-bold text-neutral-900 dark:text-neutral-100">
          {translate('ethics.title')}
        </Text>
        <View className="w-10" />
      </View>

      <DocumentHeader
        currentTargetGroup={targetGroup}
        onTargetGroupChange={handleTargetGroupChange}
      />

      <View className="flex-1 overflow-hidden py-4">
        <PagerView
          ref={pagerRef}
          style={{ flex: 1 }}
          initialPage={globalPage}
          onPageSelected={handlePageSelected}
          offscreenPageLimit={2}
        >
          {combinedPages.map((page, globalIdx) => {
            // Vị trí trang cục bộ trong targetGroup của page (để hiển thị "Trang X/Y" đúng)
            const localPageOffset
              = page.targetGroup === 'foreword'
                ? 0
                : page.targetGroup === 'broker'
                  ? offsets.broker
                  : offsets.agency;
            const localPageIdx = globalIdx - localPageOffset;

            if (page.type === 'cover') {
              return (
                <View key={page.id} className="p-1">
                  <CoverSlide
                    dataset={dataset}
                    pageIndex={localPageIdx}
                    totalPages={localVirtualPagesForTOC.length}
                  />
                </View>
              );
            }
            if (page.type === 'foreword') {
              return (
                <View key={page.id} className="p-1">
                  <ForewordSlide
                    paragraphs={page.forewordParagraphs}
                    showImage={page.showForewordImage}
                    imageMode={page.forewordImageMode}
                    pageIndex={localPageIdx}
                    totalPages={localVirtualPagesForTOC.length}
                  />
                </View>
              );
            }
            if (page.type === 'chapter') {
              return (
                <View key={page.id} className="p-1">
                  <ChapterSlide
                    chapter={page}
                    pageIndex={localPageIdx}
                    totalPages={localVirtualPagesForTOC.length}
                  />
                </View>
              );
            }
            if (page.type === 'prohibited') {
              return (
                <View key={page.id} className="p-1">
                  <ProhibitedSlide
                    dataset={dataset}
                    page={page}
                    pageIndex={localPageIdx}
                    totalPages={localVirtualPagesForTOC.length}
                  />
                </View>
              );
            }
            return <View key={page.id} />;
          })}
        </PagerView>
      </View>

      <DocumentPagination
        currentPage={currentPage}
        totalPages={localVirtualPagesForTOC.length}
        globalPage={globalPage}
        totalCombinedPages={combinedPages.length}
        onPageChange={handleLocalPageChange}
        onOpenToc={handleOpenToc}
        showTocIcon={showTocIcon}
      />

      <DocumentTableOfContents
        ref={tocRef}
        dataset={dataset}
        virtualPages={localVirtualPagesForTOC}
        currentPage={currentPage}
        onSelectPage={handleTOCSelectPage}
      />
    </View>
  );
}
