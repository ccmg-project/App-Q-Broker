import GorhomBottomSheet from '@gorhom/bottom-sheet';
import * as React from 'react';
import { Pressable, Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';

// TS shim: component uses `visible` prop instead of imperative ref.present().
// Cast through `unknown` to avoid touching call sites; runtime behavior is
// handled via a wrapped component.
const BottomSheet = GorhomBottomSheet as unknown as React.FC<
  React.PropsWithChildren<{
    visible: boolean;
    onClose: () => void;
    snapPoints?: string[];
    enablePanDown?: boolean;
    backgroundStyle?: { backgroundColor: string };
    handleIndicatorStyle?: { backgroundColor: string };
  }>
>;

export type SortFilter = 'default' | 'latest' | 'oldest';
export type StatusFilter = 'all' | 'completed' | 'not_started';

type ExamFilterProps = {
  sortBy: SortFilter;
  onSortChange: (sort: SortFilter) => void;
  statusFilter: StatusFilter;
  onStatusChange: (status: StatusFilter) => void;
};

/**
 * ExamFilter - Mirror 100% UI/UX from mini-app
 * Bộ lọc sắp xếp và lọc theo trạng thái bài thi
 */
export function ExamFilter({
  sortBy,
  onSortChange,
  statusFilter,
  onStatusChange,
}: ExamFilterProps) {
  const [sheetVisible, setSheetVisible] = React.useState(false);

  // Pending state - chỉ apply khi confirm
  const [pendingSort, setPendingSort] = React.useState<SortFilter>(sortBy);
  const [pendingStatus, setPendingStatus] = React.useState<StatusFilter>(statusFilter);

  // Count active filters cho badge
  const activeCount
    = (sortBy !== 'default' ? 1 : 0)
      + (statusFilter !== 'all' ? 1 : 0);

  const handleOpen = () => {
    setPendingSort(sortBy);
    setPendingStatus(statusFilter);
    setSheetVisible(true);
  };

  const handleApply = () => {
    onSortChange(pendingSort);
    onStatusChange(pendingStatus);
    setSheetVisible(false);
  };

  const handleReset = () => {
    setPendingSort('default');
    setPendingStatus('all');
  };

  const sortOptions: { key: SortFilter; label: string }[] = [
    { key: 'default', label: 'Mặc định' },
    { key: 'latest', label: 'Mới nhất' },
    { key: 'oldest', label: 'Cũ nhất' },
  ];

  const statusOptions: { key: StatusFilter; label: string }[] = [
    { key: 'all', label: 'Tất cả' },
    { key: 'not_started', label: 'Chưa làm' },
    { key: 'completed', label: 'Đã hoàn thành' },
  ];

  return (
    <>
      {/* Filter Trigger */}
      <View className="mb-3 flex-row items-center justify-between px-4">
        <Text className="text-sm font-semibold text-[#202244]">
          Tất cả đề thi
        </Text>

        <Pressable
          onPress={handleOpen}
          className="flex-row items-center gap-1.5 rounded-full px-3 py-1.5"
          style={{
            backgroundColor: activeCount > 0 ? colors.brand.blue : colors.gray[100],
          }}
          hitSlop={8}
        >
          {/* Filter Icon */}
          <View className="size-3.5 items-center justify-center">
            <View
              className="absolute"
              style={{
                width: 10,
                height: 2,
                backgroundColor: activeCount > 0 ? '#FFFFFF' : colors.gray[600],
                top: 0,
                borderRadius: 1,
              }}
            />
            <View
              className="absolute"
              style={{
                width: 7,
                height: 2,
                backgroundColor: activeCount > 0 ? '#FFFFFF' : colors.gray[600],
                top: 5,
                borderRadius: 1,
              }}
            />
            <View
              className="absolute"
              style={{
                width: 4,
                height: 2,
                backgroundColor: activeCount > 0 ? '#FFFFFF' : colors.gray[600],
                top: 10,
                borderRadius: 1,
              }}
            />
          </View>

          <Text
            className="text-xs font-medium"
            style={{ color: activeCount > 0 ? '#FFFFFF' : colors.gray[600] }}
          >
            Lọc
          </Text>

          {activeCount > 0 && (
            <View
              className="size-4 items-center justify-center rounded-full"
              style={{ backgroundColor: '#FFFFFF' }}
            >
              <Text
                className="text-[10px] font-bold"
                style={{ color: colors.brand.blue }}
              >
                {activeCount}
              </Text>
            </View>
          )}
        </Pressable>
      </View>

      {/* Filter Sheet */}
      <BottomSheet
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
        snapPoints={['auto']}
        enablePanDown
        backgroundStyle={{ backgroundColor: colors.background.primary }}
        handleIndicatorStyle={{ backgroundColor: colors.gray[300] }}
      >
        <View className="px-4 pt-2 pb-8">
          {/* Sheet Header */}
          <View className="flex-row items-center justify-between border-b border-[#F1F5F9] py-3">
            <Text className="text-base font-bold text-[#202244]">
              Bộ lọc
            </Text>
            <Pressable onPress={handleReset} hitSlop={8}>
              <Text className="text-sm font-medium" style={{ color: colors.brand.blue }}>
                Đặt lại
              </Text>
            </Pressable>
          </View>

          {/* Sort Section */}
          <View className="mb-5">
            <Text className="mb-3 text-xs font-semibold tracking-wide text-[#94A3B8] uppercase">
              Sắp xếp theo
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {sortOptions.map((opt) => {
                const isActive = pendingSort === opt.key;
                return (
                  <Pressable
                    key={opt.key}
                    onPress={() => setPendingSort(opt.key)}
                    className="rounded-full px-4 py-2"
                    style={{
                      backgroundColor: isActive
                        ? 'rgb(184, 212, 230)'
                        : colors.gray[100],
                      borderWidth: 1,
                      borderColor: colors.gray[200],
                    }}
                    hitSlop={8}
                  >
                    <Text
                      className="text-sm font-medium"
                      style={{ color: colors.gray[700] }}
                    >
                      {opt.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Status Section */}
          <View className="mb-6">
            <Text className="mb-3 text-xs font-semibold tracking-wide text-[#94A3B8] uppercase">
              Trạng thái
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {statusOptions.map((opt) => {
                const isActive = pendingStatus === opt.key;
                return (
                  <Pressable
                    key={opt.key}
                    onPress={() => setPendingStatus(opt.key)}
                    className="rounded-full px-4 py-2"
                    style={{
                      backgroundColor: isActive
                        ? 'rgb(184, 212, 230)'
                        : colors.gray[100],
                      borderWidth: 1,
                      borderColor: colors.gray[200],
                    }}
                    hitSlop={8}
                  >
                    <Text
                      className="text-sm font-medium"
                      style={{ color: colors.gray[700] }}
                    >
                      {opt.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Apply Button */}
          <Pressable
            onPress={handleApply}
            className="items-center rounded-xl py-4"
            style={{ backgroundColor: colors.brand.blue }}
            hitSlop={8}
          >
            <Text className="text-base font-bold text-white">
              Áp dụng
            </Text>
          </Pressable>
        </View>
      </BottomSheet>
    </>
  );
}
