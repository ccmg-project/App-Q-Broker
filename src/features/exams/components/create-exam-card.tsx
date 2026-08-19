import type { IconName } from 'react-native-remix-icon';
import type { ExamTab } from '../types';
import * as React from 'react';

import { TextInput } from 'react-native';
import Icon from 'react-native-remix-icon';

import { Pressable, Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';

type CreateExamCardProps = {
  activeTab: ExamTab;
  onCreate: () => void;
  value: string;
  onChange: (value: string) => void;
  defaultName?: string;
};

const TAB_LABELS_TITLE: Record<ExamTab, string> = {
  'co-so': 'Tự luyện Đề Cơ sở',
  'chuyen-mon': 'Tự luyện Đề Chuyên môn',
};

const TAB_DESCRIPTIONS: Record<ExamTab, string> = {
  'co-so':
    'Bộ đề thi gồm 40 câu hỏi được tạo ngẫu nhiên từ Chuyên đề 1 đến Chuyên đề 12.',
  'chuyen-mon':
    'Bộ đề thi gồm 40 câu hỏi được tạo ngẫu nhiên từ Chuyên đề 13 đến Chuyên đề 18.',
};

const SCOPE_LABELS: Record<ExamTab, string> = {
  'co-so': 'Chuyên đề 1 -> 12',
  'chuyen-mon': 'Chuyên đề 13 -> 18',
};

/**
 * CreateExamCard - Mirror 100% UI/UX from mini-app
 */
export function CreateExamCard({
  activeTab,
  onCreate,
  value,
  onChange,
  defaultName,
}: CreateExamCardProps) {
  const categoryColors = colors.brand.categories.co_so;
  const title = TAB_LABELS_TITLE[activeTab];
  const description = TAB_DESCRIPTIONS[activeTab];
  const scope = SCOPE_LABELS[activeTab];

  // Use defaultName if provided, otherwise compute from activeTab
  const placeholder
    = defaultName
      || `Đề tự luyện ${activeTab === 'co-so' ? 'Cơ sở' : 'Chuyên môn'}`;

  return (
    <View className="mx-4 mt-4 rounded-3xl bg-white p-6 shadow-md">
      {/* Icon Container */}
      <View className="items-center">
        <View
          className="mb-4 size-12 items-center justify-center rounded-2xl"
          style={{ backgroundColor: categoryColors.bg }}
        >
          {/* Exam Paper SVG Icon */}
          <View className="relative size-7 items-center justify-center">
            <View
              className="absolute"
              style={{
                width: 27,
                height: 32,
                borderWidth: 1.5,
                borderColor: categoryColors.text,
                borderRadius: 5,
                backgroundColor: categoryColors.bg,
                opacity: 0.12,
              }}
            />
            <View
              className="absolute"
              style={{
                width: 27,
                height: 32,
                borderWidth: 1.5,
                borderColor: categoryColors.text,
                borderRadius: 5,
              }}
            />
            {/* Title line */}
            <View
              className="absolute"
              style={{
                width: 15,
                height: 2,
                backgroundColor: categoryColors.text,
                top: 4,
                borderRadius: 1,
              }}
            />
            {/* Question 1 */}
            <View
              className="absolute"
              style={{
                width: 4,
                height: 3,
                borderWidth: 1,
                borderColor: categoryColors.text,
                borderRadius: 1,
                top: 10,
                left: 7,
              }}
            />
            <View
              className="absolute"
              style={{
                width: 7,
                height: 2,
                backgroundColor: categoryColors.text,
                opacity: 0.5,
                top: 10,
                right: 8,
                borderRadius: 1,
              }}
            />
            {/* Question 2 */}
            <View
              className="absolute"
              style={{
                width: 4,
                height: 3,
                borderWidth: 1,
                borderColor: categoryColors.text,
                borderRadius: 1,
                top: 16,
                left: 7,
              }}
            />
            <View
              className="absolute"
              style={{
                width: 7,
                height: 2,
                backgroundColor: categoryColors.text,
                opacity: 0.5,
                top: 16,
                right: 8,
                borderRadius: 1,
              }}
            />
            {/* Question 3 */}
            <View
              className="absolute"
              style={{
                width: 4,
                height: 3,
                borderWidth: 1,
                borderColor: categoryColors.text,
                borderRadius: 1,
                top: 22,
                left: 7,
              }}
            />
            <View
              className="absolute"
              style={{
                width: 7,
                height: 2,
                backgroundColor: categoryColors.text,
                opacity: 0.5,
                top: 22,
                right: 8,
                borderRadius: 1,
              }}
            />
          </View>
        </View>
      </View>

      {/* Title */}
      <Text className="mb-1 text-center text-lg font-bold text-[#202244]">
        {title}
      </Text>

      {/* Description */}
      <Text className="mb-4 px-2 text-center text-sm text-[#545454]">
        {description}
      </Text>

      {/* Structure Section */}
      <View className="mb-6">
        <Text className="mb-2 text-xs font-bold tracking-wider text-[#94A3B8] uppercase">
          Cấu trúc đề tự luyện
        </Text>
        <View className="rounded-2xl border border-[#F1F5F9] bg-[#F8FAFC] p-4">
          {/* Total Questions */}
          <View className="flex-row items-center justify-between border-b border-[#F1F5F9] py-1.5">
            <Text className="text-sm text-[#545454]">Tổng số câu hỏi</Text>
            <Text className="text-sm font-semibold text-[#202244]">40 câu</Text>
          </View>
          {/* Duration */}
          <View className="flex-row items-center justify-between border-b border-[#F1F5F9] py-1.5">
            <Text className="text-sm text-[#545454]">Thời gian làm bài</Text>
            <Text className="text-sm font-semibold text-[#202244]">
              120 phút
            </Text>
          </View>
          {/* Scope */}
          <View className="flex-row items-center justify-between py-1.5">
            <Text className="text-sm text-[#545454]">Phạm vi câu hỏi</Text>
            <Text className="text-sm font-semibold text-[#202244]">
              {scope}
            </Text>
          </View>
        </View>
      </View>

      {/* Exam Name Input */}
      <View className="mb-6">
        <Text className="mb-2 text-xs font-bold tracking-wider text-[#94A3B8] uppercase">
          Đặt tên cho đề thi
        </Text>
        <View className="relative">
          <Text
            className="absolute top-1/2 left-4 -translate-y-1/2 text-sm font-medium"
            style={{ color: value ? colors.text.primary : colors.gray[400] }}
          >
            {value || placeholder}
          </Text>
          <View
            className="h-[52px] rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC]"
            style={{ paddingLeft: 16, paddingRight: value ? 40 : 16 }}
          >
            <View className="h-full" style={{ paddingRight: 16 }}>
              <TextInput
                value={value}
                onChangeText={onChange}
                className="h-full text-sm font-medium text-transparent"
                placeholderTextColor={colors.gray[400]}
                autoCorrect={false}
              />
            </View>
          </View>
          {value
            ? (
                <Pressable
                  onPress={() => onChange('')}
                  className="absolute top-1/2 right-3 size-5 -translate-y-1/2 items-center justify-center"
                  hitSlop={8}
                >
                  <Icon name="close-circle-line" size={20} color={colors.gray[400]} />
                </Pressable>
              )
            : null}
        </View>
      </View>

      {/* Create Button */}
      <Pressable
        onPress={onCreate}
        className="items-center rounded-2xl py-4"
        style={{ backgroundColor: colors.brand.blue }}
        hitSlop={8}
      >
        <Text className="text-base font-bold tracking-wider text-white uppercase">
          Tạo đề thi mới
        </Text>
      </Pressable>
    </View>
  );
}
