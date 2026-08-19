import * as React from 'react';

import { ActivityIndicator, Pressable, Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';

type ResumeExamCardProps = {
  examName: string;
  startedAt: number;
  timeLeft: number;
  totalQuestions: number;
  answeredQuestions: number;
  onContinue: () => void;
  onDelete?: () => void;
  isDeleting?: boolean;
};

/**
 * ResumeExamCard - Mirror 100% UI/UX from mini-app
 */
export function ResumeExamCard({
  examName,
  startedAt,
  timeLeft,
  totalQuestions,
  answeredQuestions,
  onContinue,
  onDelete,
  isDeleting,
}: ResumeExamCardProps) {
  const minutes = Math.max(0, Math.floor(timeLeft / 60));
  const seconds = Math.max(0, timeLeft % 60);
  const startedAtDate = new Date(startedAt);

  const formatDateTime = (date: Date) => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const mins = date.getMinutes().toString().padStart(2, '0');
    return `${day}/${month}/${year}, ${hours}:${mins}`;
  };

  const timeFormatted
    = seconds > 0
      ? `${minutes} phút ${seconds} giây`
      : `${minutes} phút`;

  return (
    <View className="mx-4 mt-4 rounded-3xl bg-white p-6 shadow-md">
      {/* Icon Container with Clock Badge */}
      <View className="mb-4 items-center justify-center rounded-full">
        <View
          className="size-16 items-center justify-center rounded-full"
          style={{ backgroundColor: colors.brand.info.amber.iconBg }}
        >
          {/* Exam Paper with Clock SVG */}
          <View className="relative size-16 items-center justify-center">
            {/* Paper Body */}
            <View
              className="absolute"
              style={{
                width: 44,
                height: 54,
                borderWidth: 1.8,
                borderColor: colors.brand.info.amber.iconDark,
                borderRadius: 8,
                backgroundColor: colors.brand.info.amber.iconBg,
                opacity: 0.12,
              }}
            />
            <View
              className="absolute"
              style={{
                width: 44,
                height: 54,
                borderWidth: 1.8,
                borderColor: colors.brand.info.amber.iconDark,
                borderRadius: 8,
              }}
            />
            {/* Title line */}
            <View
              className="absolute"
              style={{
                width: 24,
                height: 4,
                backgroundColor: colors.brand.info.amber.iconDark,
                top: 12,
                left: 10,
                borderRadius: 2,
              }}
            />
            {/* Line 1 */}
            <View
              className="absolute"
              style={{
                width: 24,
                height: 3,
                backgroundColor: colors.brand.info.amber.iconDark,
                opacity: 0.5,
                top: 22,
                left: 10,
                borderRadius: 1.5,
              }}
            />
            {/* Line 2 */}
            <View
              className="absolute"
              style={{
                width: 16,
                height: 3,
                backgroundColor: colors.brand.info.amber.iconDark,
                opacity: 0.5,
                top: 30,
                left: 10,
                borderRadius: 1.5,
              }}
            />
            {/* Clock Badge */}
            <View
              className="absolute items-center justify-center rounded-full"
              style={{
                width: 32,
                height: 32,
                backgroundColor: '#FFFFFF',
                borderWidth: 1.8,
                borderColor: colors.brand.info.amber.iconDark,
                right: -4,
                bottom: -4,
              }}
            >
              {/* Clock hands */}
              <View
                className="absolute"
                style={{
                  width: 2,
                  height: 8,
                  backgroundColor: colors.brand.info.amber.iconDark,
                  top: 6,
                  left: '50%',
                  transform: [{ translateX: -1 }],
                }}
              />
              <View
                className="absolute"
                style={{
                  width: 2,
                  height: 6,
                  backgroundColor: colors.brand.info.amber.iconDark,
                  left: '50%',
                  top: 10,
                  transform: [{ rotate: '45deg' }, { translateX: -1 }],
                }}
              />
            </View>
          </View>
        </View>
      </View>

      {/* Title */}
      <Text className="mb-2 text-center text-lg font-bold text-[#202244]">
        Tiếp tục bài đang làm dở
      </Text>

      {/* Description with exam name */}
      <Text className="mb-6 px-2 text-center text-sm text-[#545454]">
        {examName || 'Bài thi đang làm dở'}
      </Text>

      {/* Progress Section */}
      <View className="mb-6 rounded-2xl border border-[#F1F5F9]/50 bg-[#F8FAFC] p-4">
        {/* Created Time */}
        <View className="flex-row items-center justify-between py-1.5">
          <Text className="text-sm text-[#545454]">Đã tạo lúc</Text>
          <Text className="text-sm font-semibold text-[#202244]">
            {formatDateTime(startedAtDate)}
          </Text>
        </View>
        {/* Progress */}
        <View className="flex-row items-center justify-between py-1.5">
          <Text className="text-sm text-[#545454]">Câu đã trả lời</Text>
          <Text className="text-sm font-semibold text-[#202244]">
            {answeredQuestions}
            /
            {totalQuestions}
          </Text>
        </View>
        {/* Time Left */}
        <View className="flex-row items-center justify-between py-1.5">
          <Text className="text-sm text-[#545454]">Thời gian còn lại</Text>
          <Text className="text-sm font-semibold text-warning-500">
            {timeFormatted}
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View className="flex-col gap-3">
        {/* Continue Button */}
        <Pressable
          onPress={onContinue}
          disabled={isDeleting}
          className="items-center rounded-2xl py-4"
          style={{ backgroundColor: colors.brand.blue }}
          hitSlop={8}
        >
          <Text className="text-base font-bold tracking-wider text-white uppercase">
            Tiếp tục làm bài
          </Text>
        </Pressable>

        {/* Delete Button */}
        {onDelete && (
          <Pressable
            onPress={onDelete}
            disabled={isDeleting}
            className="flex-row items-center justify-center gap-2 rounded-full border border-red-200 py-3"
            hitSlop={8}
          >
            {isDeleting
              ? (
                  <>
                    <ActivityIndicator size="small" color={colors.danger.primary} />
                    <Text className="text-base font-semibold text-red-500">
                      Đang xoá...
                    </Text>
                  </>
                )
              : (
                  <>
                    {/* Delete Icon */}
                    <View className="size-4 items-center justify-center">
                      <View
                        className="absolute h-3.5 w-0.5 bg-red-500"
                        style={{ transform: [{ rotate: '45deg' }] }}
                      />
                      <View
                        className="absolute h-3.5 w-0.5 bg-red-500"
                        style={{ transform: [{ rotate: '-45deg' }] }}
                      />
                    </View>
                    <Text className="text-base font-semibold text-red-500">
                      Xoá bài làm
                    </Text>
                  </>
                )}
          </Pressable>
        )}
      </View>
    </View>
  );
}
