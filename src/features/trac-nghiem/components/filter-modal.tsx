import type { BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import { BottomSheetModal, useBottomSheet } from '@gorhom/bottom-sheet';
import * as React from 'react';
import { Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useUniwind } from 'uniwind';

import { Text, Pressable as UIPressable } from '@/components/ui';
import colors from '@/components/ui/colors';

export type SortOption = 'default' | 'newest' | 'oldest';
export type StatusOption = 'all' | 'chua-lam' | 'da-lam';

type FilterModalProps = {
  onApply: (filters: { sort: SortOption; status: StatusOption }) => void;
  onReset: () => void;
};

export function FilterModal({ onApply, onReset }: FilterModalProps) {
  const ref = React.useRef<BottomSheetModal>(null);
  const [sort, setSort] = React.useState<SortOption>('default');
  const [status, setStatus] = React.useState<StatusOption>('all');
  const { theme } = useUniwind();

  const present = React.useCallback(() => {
    ref.current?.present();
  }, []);

  const dismiss = React.useCallback(() => {
    ref.current?.dismiss();
  }, []);

  const handleApply = () => {
    onApply({ sort, status });
    dismiss();
  };

  const handleReset = () => {
    setSort('default');
    setStatus('all');
    onReset();
    dismiss();
  };

  const renderHandleComponent = React.useCallback(
    () => (
      <View className="mt-2 mb-6 h-1 w-12 self-center rounded-lg bg-gray-400 dark:bg-gray-700" />
    ),
    [],
  );

  const backgroundStyle = React.useMemo(
    () => ({
      backgroundColor: theme === 'dark' ? colors.neutral[900] : colors.white,
    }),
    [theme],
  );

  return (
    <>
      <UIPressable onPress={present} className="flex-row items-center gap-1" hitSlop={8}>
        <Text className="rounded-full bg-[#d2e3f0] px-2 py-1 text-sm text-[#4A708B] dark:text-neutral-400">≡ Bộ lọc</Text>
      </UIPressable>

      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={['50%']}
        backdropComponent={renderBackdrop}
        backgroundStyle={backgroundStyle}
        enableDynamicSizing={false}
        handleComponent={renderHandleComponent}
      >
        <View className="flex-1 px-4 pb-6">
          <View className="mb-6 flex-row items-center justify-between border-b border-neutral-200 pb-4 dark:border-neutral-700">
            <Text className="text-xl font-bold text-neutral-900 dark:text-white">
              Bộ lọc
            </Text>

            <UIPressable onPress={handleReset} hitSlop={8}>
              <Text className="text-base font-semibold text-blue-600 dark:text-blue-400">
                Đặt lại
              </Text>
            </UIPressable>
          </View>

          <View className="mb-6">
            <Text className="mb-3 text-sm font-semibold text-neutral-600 dark:text-neutral-300">
              SẮP XẾP
            </Text>
            <View className="flex-row flex-wrap gap-3">
              <UIPressable
                onPress={() => setSort('default')}
                className={`rounded-full px-6 py-3 ${sort === 'default'
                  ? 'bg-[#B6D4E8]'
                  : 'border border-neutral-200 bg-white dark:border-neutral-600 dark:bg-neutral-700'
                }`}
              >
                <Text
                  className={`text-sm font-medium ${sort === 'default'
                    ? 'text-[#26313D] dark:text-white'
                    : 'text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  Mặc định
                </Text>
              </UIPressable>
              <UIPressable
                onPress={() => setSort('newest')}
                className={`rounded-full px-6 py-3 ${sort === 'newest'
                  ? 'bg-[#B6D4E8]'
                  : 'border border-neutral-200 bg-white dark:border-neutral-600 dark:bg-neutral-700'
                }`}
              >
                <Text
                  className={`text-sm font-medium ${sort === 'newest'
                    ? 'text-[#26313D] dark:text-white'
                    : 'text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  Mới nhất
                </Text>
              </UIPressable>
              <UIPressable
                onPress={() => setSort('oldest')}
                className={`rounded-full px-6 py-3 ${sort === 'oldest'
                  ? 'bg-[#B6D4E8]'
                  : 'border border-neutral-200 bg-white dark:border-neutral-600 dark:bg-neutral-700'
                }`}
              >
                <Text
                  className={`text-sm font-medium ${sort === 'oldest'
                    ? 'text-[#26313D] dark:text-white'
                    : 'text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  Cũ nhất
                </Text>
              </UIPressable>
            </View>
          </View>

          <View className="mb-8">
            <Text className="mb-3 text-sm font-semibold text-neutral-600 dark:text-neutral-300">
              TRẠNG THÁI
            </Text>
            <View className="flex-row flex-wrap gap-3">
              <UIPressable
                onPress={() => setStatus('all')}
                className={`rounded-full px-6 py-3 ${status === 'all'
                  ? 'bg-[#B6D4E8]'
                  : 'border border-neutral-200 bg-white dark:border-neutral-600 dark:bg-neutral-700'
                }`}
              >
                <Text
                  className={`text-sm font-medium ${status === 'all'
                    ? 'text-[#26313D] dark:text-white'
                    : 'text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  Tất cả
                </Text>
              </UIPressable>
              <UIPressable
                onPress={() => setStatus('chua-lam')}
                className={`rounded-full px-6 py-3 ${status === 'chua-lam'
                  ? 'bg-[#B6D4E8]'
                  : 'border border-neutral-200 bg-white dark:border-neutral-600 dark:bg-neutral-700'
                }`}
              >
                <Text
                  className={`text-sm font-medium ${status === 'chua-lam'
                    ? 'text-[#26313D] dark:text-white'
                    : 'text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  Chưa làm
                </Text>
              </UIPressable>
              <UIPressable
                onPress={() => setStatus('da-lam')}
                className={`rounded-full px-6 py-3 ${status === 'da-lam'
                  ? 'bg-[#B6D4E8]'
                  : 'border border-neutral-200 bg-white dark:border-neutral-600 dark:bg-neutral-700'
                }`}
              >
                <Text
                  className={`text-sm font-medium ${status === 'da-lam'
                    ? 'text-[#26313D] dark:text-white'
                    : 'text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  Đã làm
                </Text>
              </UIPressable>
            </View>
          </View>

          <UIPressable
            onPress={handleApply}
            className="w-full items-center rounded-full bg-[#B6D4E8] py-3"
          >
            <Text className="text-lg font-bold text-[#26313D]">
              Áp dụng
            </Text>
          </UIPressable>
        </View>
      </BottomSheetModal>
    </>
  );
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function CustomBackdrop({ style }: BottomSheetBackdropProps) {
  const { close } = useBottomSheet();
  return (
    <AnimatedPressable
      onPress={() => close()}
      entering={FadeIn.duration(50)}
      exiting={FadeOut.duration(20)}
      style={[style, { backgroundColor: 'rgba(0, 0, 0, 0.4)' }]}
    />
  );
}

function renderBackdrop(props: BottomSheetBackdropProps) {
  return <CustomBackdrop {...props} />;
}
