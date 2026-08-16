import type { ExamTab } from '../types';

import * as React from 'react';
import { TextInput } from 'react-native';

import { Pressable, Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';

type CreateExamCardProps = {
  activeTab: ExamTab;
  onCreate: () => void;
  value: string;
  onChange: (value: string) => void;
};

const TAB_LABELS: Record<ExamTab, string> = {
  'co-so': 'Cơ sở',
  'chuyen-mon': 'Chuyên môn',
};

/**
 * Card hiển thị khi user CHƯA có bài làm dở.
 * - Cho phép đặt tên (không bắt buộc) → callback `onCreate`.
 */
export function CreateExamCard({
  activeTab,
  onCreate,
  value,
  onChange,
}: CreateExamCardProps) {
  const label = TAB_LABELS[activeTab];
  return (
    <View
      className="rounded-3xl p-5"
      style={{ backgroundColor: colors.brand.background }}
    >
      <Text className="mb-1 text-lg font-bold text-[#202244] dark:text-white">
        Tạo đề thi tự luyện
      </Text>
      <Text className="mb-4 text-sm text-neutral-500 dark:text-neutral-400">
        {`Đề gồm 40 câu hỏi ngẫu nhiên cho mục ${label}. Bạn có thể tiếp tục làm dở bất cứ lúc nào.`}
      </Text>

      <Text className="mb-2 text-sm font-semibold text-[#202244] dark:text-white">
        Tên đề thi (tuỳ chọn)
      </Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={`VD: Ôn tập ${label} buổi tối`}
        placeholderTextColor={colors.text.muted}
        className="mb-4 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-[#202244] dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
      />

      <Pressable
        onPress={onCreate}
        className="items-center rounded-2xl py-4"
        style={{ backgroundColor: colors.brand.primary }}
        hitSlop={8}
      >
        <Text className="text-base font-bold tracking-wider text-white uppercase">
          Bắt đầu làm bài
        </Text>
      </Pressable>
    </View>
  );
}
