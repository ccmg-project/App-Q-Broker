import type { BottomSheetModal as BottomSheetModalRef } from '@gorhom/bottom-sheet';
import type { ReactNode, Ref } from 'react';

import type { CourseFilters, CourseOrg, FilterKey } from '@/features/home/course-types';

import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { twMerge } from 'tailwind-merge';
import { withUniwind } from 'uniwind';

import { Modal, Pressable, Text, View } from '@/components/ui';
import { Check as CheckIcon } from '@/components/ui/icons';
import {
  FORMAT_OPTIONS,
  LANGUAGE_OPTIONS,
  LEVEL_OPTIONS,
  PRICE_OPTIONS,
  PROVIDER_OPTIONS,
} from '@/features/home/course-types';

const FilterScrollView = withUniwind(BottomSheetScrollView);

export function FilterModal({
  ref,
  filters,
  activeProvider,
  onProviderChange,
  onToggle,
  onReset,
  onApply,
}: {
  ref?: Ref<BottomSheetModalRef>;
  filters: CourseFilters;
  activeProvider: CourseOrg;
  onProviderChange: (value: CourseOrg) => void;
  onToggle: (key: FilterKey, value: string) => void;
  onReset: () => void;
  onApply: () => void;
}) {
  return (
    <Modal ref={ref} snapPoints={['85%']} title="Bộ Lọc">
      <View className="flex-1">
        <View className="flex-row justify-end px-4 pb-2">
          <Pressable accessibilityRole="button" onPress={onReset}>
            <Text className="text-base font-medium text-blue-600 underline">
              Thiết lập lại
            </Text>
          </Pressable>
        </View>

        <FilterScrollView className="flex-1 px-4">
          <FilterSection title="Nhà cung cấp">
            {PROVIDER_OPTIONS.map(option => (
              <FilterCheckbox
                key={option.value}
                label={option.label}
                checked={activeProvider === option.value}
                onToggle={() => onProviderChange(option.value)}
                round
              />
            ))}
          </FilterSection>

          <FilterSection title="Học phí">
            {PRICE_OPTIONS.map(option => (
              <FilterCheckbox
                key={option.value}
                label={option.label}
                checked={filters.price.includes(option.value)}
                onToggle={() => onToggle('price', option.value)}
              />
            ))}
          </FilterSection>

          <FilterSection title="Cấp độ">
            <View className="flex-row flex-wrap">
              {LEVEL_OPTIONS.map(option => (
                <View key={option.value} className="w-1/2">
                  <FilterCheckbox
                    label={option.label}
                    checked={filters.level.includes(option.value)}
                    onToggle={() => onToggle('level', option.value)}
                  />
                </View>
              ))}
            </View>
          </FilterSection>

          <FilterSection title="Hình thức học">
            {FORMAT_OPTIONS.map(option => (
              <FilterCheckbox
                key={option.value}
                label={option.label}
                checked={filters.format.includes(option.value)}
                onToggle={() => onToggle('format', option.value)}
              />
            ))}
          </FilterSection>

          <FilterSection title="Ngôn ngữ">
            {LANGUAGE_OPTIONS.map(option => (
              <FilterCheckbox
                key={option.value}
                label={option.label}
                checked={filters.language.includes(option.value)}
                onToggle={() => onToggle('language', option.value)}
              />
            ))}
          </FilterSection>

          <View className="h-4" />
        </FilterScrollView>

        <View className="px-4 pt-3 pb-6">
          <Pressable
            accessibilityRole="button"
            onPress={onApply}
            style={{ outlineWidth: 0 }}
            className="items-center rounded-xl bg-blue-600 py-4"
          >
            <Text className="text-base font-semibold text-white">Áp dụng</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

function FilterSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View className="border-b border-neutral-100 py-4 dark:border-neutral-800">
      <Text className="mb-3 text-base font-bold text-neutral-900 dark:text-white">{title}</Text>
      {children}
    </View>
  );
}

function FilterCheckbox({
  label,
  checked,
  onToggle,
  round = false,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
  round?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole={round ? 'radio' : 'checkbox'}
      accessibilityState={{ checked }}
      onPress={onToggle}
      className="flex-row items-center gap-3 py-2"
    >
      <View
        className={twMerge(
          'size-6 items-center justify-center border-2 border-neutral-300 dark:border-neutral-600',
          round ? 'rounded-full' : 'rounded-md',
          checked && round && 'border-blue-600',
          checked && !round && 'border-blue-600 bg-blue-600',
        )}
      >
        {checked && round && <View className="size-3 rounded-full bg-blue-600" />}
        {checked && !round && <CheckIcon width={14} height={14} color="#fff" />}
      </View>
      <Text className="text-base text-neutral-700 dark:text-neutral-200">
        {label}
      </Text>
    </Pressable>
  );
}
