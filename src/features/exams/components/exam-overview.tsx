import * as React from 'react';

import { Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';

type ExamOverviewProps = {
  examName: string;
  durationMinutes: number;
  questionCount: number;
};

/**
 * ExamOverview - Mirror 100% UI/UX from mini-app
 * Hiển thị thông tin tổng quan của bài thi
 */
export function ExamOverview({
  examName,
  durationMinutes,
  questionCount,
}: ExamOverviewProps) {
  return (
    <View className="mb-6 px-4">
      {/* Exam Name */}
      <Text
        className="mb-4 text-xl font-bold"
        style={{ color: colors.text.primary }}
      >
        {examName}
      </Text>

      {/* Info Cards */}
      <View className="flex-col gap-3">
        {/* Duration Card */}
        <View
          className="flex-row items-center gap-3 rounded-xl p-3"
          style={{ backgroundColor: colors.brand.info.blue.bg }}
        >
          {/* Clock Icon */}
          <View
            className="size-8 items-center justify-center rounded-full"
            style={{
              backgroundColor: colors.background.primary,
            }}
          >
            <View className="size-4 items-center justify-center">
              {/* Clock SVG */}
              <View
                className="absolute rounded-full border-2"
                style={{
                  width: 14,
                  height: 14,
                  borderColor: colors.brand.info.blue.icon,
                }}
              />
              <View
                className="absolute"
                style={{
                  width: 2,
                  height: 4,
                  backgroundColor: colors.brand.info.blue.icon,
                  top: 3,
                  left: '50%',
                  transform: [{ translateX: -1 }],
                }}
              />
              <View
                className="absolute"
                style={{
                  width: 2,
                  height: 3,
                  backgroundColor: colors.brand.info.blue.icon,
                  left: '50%',
                  top: 5,
                  transform: [{ rotate: '45deg' }, { translateX: -1 }],
                }}
              />
            </View>
          </View>

          <View>
            <Text
              className="text-xs font-medium uppercase"
              style={{ color: colors.text.muted }}
            >
              Thời gian làm bài
            </Text>
            <Text
              className="text-sm font-semibold"
              style={{ color: colors.text.primary }}
            >
              {durationMinutes} phút
            </Text>
          </View>
        </View>

        {/* Question Count Card */}
        <View
          className="flex-row items-center gap-3 rounded-xl p-3"
          style={{ backgroundColor: colors.brand.info.purple.bg }}
        >
          {/* Question Icon */}
          <View
            className="size-8 items-center justify-center rounded-full"
            style={{
              backgroundColor: colors.background.primary,
            }}
          >
            <View className="size-4 items-center justify-center">
              {/* Question mark SVG */}
              <Text
                className="text-lg font-bold"
                style={{ color: colors.brand.info.purple.icon }}
              >
                ?
              </Text>
            </View>
          </View>

          <View>
            <Text
              className="text-xs font-medium uppercase"
              style={{ color: colors.text.muted }}
            >
              Số câu hỏi
            </Text>
            <Text
              className="text-sm font-semibold"
              style={{ color: colors.text.primary }}
            >
              {questionCount} câu
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
