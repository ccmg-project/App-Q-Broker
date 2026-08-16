import * as React from 'react';

import { Image, Text, View } from '@/components/ui';
import colors from '@/components/ui/colors';

import { PASS_THRESHOLD_PERCENTAGE } from '@/lib/exams';

type ShareCardProps = {
  id?: string;
  userName: string;
  userAvatar: string;
  examName: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  date: string;
  timeString?: string;
  qrCodeUrl?: string;
  userTier?: string;
  isPreview?: boolean;
};

const SHARE_CARD_WIDTH = 360;
const SHARE_CARD_HEIGHT = 540;

const QBROKER_WATERMARK = require('@/../assets/logo/qbroker.png');
const VARS_LOGO = require('@/../assets/var-gresa/Logo_VARS_KVMN.png');

/**
 * ShareCard - mirror design mini-app (passed = xanh mint, failed = đỏ nhạt).
 * Render bằng View/Text/Image thuần React Native để:
 * - Tương thích mọi platform (iOS/Android/Web).
 * - Có thể chụp ảnh qua `react-native-view-shot` nếu sau này cần share.
 */
export function ShareCard({
  id = 'share-card',
  userName,
  userAvatar,
  examName,
  score,
  totalQuestions,
  percentage,
  date,
  timeString = '00:00',
  qrCodeUrl,
  userTier = 'Đồng I',
  isPreview = true,
}: ShareCardProps) {
  const isPassed = percentage >= PASS_THRESHOLD_PERCENTAGE;
  const bg = isPassed ? colors.brand.blueLight : colors.brand.failedBackground;
  const accent = isPassed ? colors.brand.secondary : colors.brand.failedPrimary;
  const mint = colors.brand.mint;
  const totalLabel = totalQuestions.toString().padStart(2, '0');
  const scoreLabel = score.toString().padStart(2, '0');

  return (
    <View
      id={id}
      className="overflow-hidden rounded-3xl"
      style={{
        width: SHARE_CARD_WIDTH,
        height: SHARE_CARD_HEIGHT,
        backgroundColor: bg,
        paddingHorizontal: 24,
        paddingVertical: 28,
        // Hide off-screen khi capture nhưng vẫn hiển thị khi isPreview=true.
        ...(isPreview
          ? {}
          : { position: 'absolute', left: -10000, top: 0 }),
      }}
    >
      {/* Decorative gradient circles */}
      <View
        className="absolute -top-16 -right-16 size-40 rounded-full opacity-30"
        style={{ backgroundColor: accent }}
      />
      <View
        className="absolute -bottom-16 -left-16 size-40 rounded-full opacity-30"
        style={{ backgroundColor: isPassed ? mint : colors.brand.failedSecondary }}
      />

      {/* VARS logo */}
      <View className="mb-3 items-center">
        <Image
          source={VARS_LOGO}
          style={{ height: 40, width: 120 }}
          contentFit="contain"
        />
      </View>

      {/* Main glass card */}
      <View className="flex-1 rounded-3xl border border-white/60 bg-white/85 px-5 py-4">
        {/* Avatar + Name + Tier */}
        <View className="items-center">
          <View
            className="mb-1 items-center justify-center rounded-full p-1"
            style={{ backgroundColor: mint, width: 80, height: 80 }}
          >
            {userAvatar
              ? (
                  <Image
                    source={{ uri: userAvatar }}
                    style={{ width: 72, height: 72, borderRadius: 36, borderWidth: 3, borderColor: '#fff' }}
                    contentFit="cover"
                  />
                )
              : (
                  <View
                    className="items-center justify-center rounded-full"
                    style={{ width: 72, height: 72, borderColor: '#fff', borderWidth: 3, backgroundColor: colors.brand.accent }}
                  >
                    <Text className="text-2xl font-bold" style={{ color: colors.brand.secondary }}>
                      {userName.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                )}
          </View>
          <Text
            className="text-center text-xl font-black tracking-tight"
            numberOfLines={2}
            style={{ color: colors.brand.primary }}
          >
            {userName}
          </Text>
          <Text
            className="mt-0.5 text-[10px] font-semibold tracking-widest uppercase opacity-80"
            style={{ color: colors.brand.secondary }}
          >
            {`Level: ${userTier}`}
          </Text>
        </View>

        {/* Watermark */}
        <View className="my-3 items-center">
          <Image
            source={QBROKER_WATERMARK}
            style={{ width: 72, height: 72, opacity: 0.08 }}
            contentFit="contain"
          />
        </View>

        {/* Achievement + Exam name */}
        <View className="items-center">
          <Text
            className="text-[10px] font-bold tracking-widest uppercase opacity-40"
            style={{ color: colors.brand.secondary }}
          >
            Thành tích luyện thi
          </Text>
          <Text
            className="mt-1 text-center text-lg/tight font-black"
            numberOfLines={3}
            style={{ color: colors.brand.primary }}
          >
            {examName}
          </Text>
        </View>

        {/* Score bar */}
        <View className="mt-3 flex-row items-center justify-between rounded-2xl bg-white/50 px-4 py-3">
          <View className="flex-1 items-center">
            <Text className="text-[10px] font-black tracking-wider uppercase" style={{ color: colors.text.muted }}>
              Đúng
            </Text>
            <Text className="mt-1 text-lg font-black" style={{ color: accent }}>
              {scoreLabel}
              /
              {totalLabel}
            </Text>
          </View>
          <View className="flex-1 items-center">
            <Text className="text-[10px] font-black tracking-wider uppercase" style={{ color: colors.text.muted }}>
              Thời gian
            </Text>
            <Text className="mt-1 text-lg font-black" style={{ color: accent }}>
              {timeString}
            </Text>
          </View>
          <View className="flex-1 items-center">
            <Text className="text-[10px] font-black tracking-wider uppercase" style={{ color: colors.text.muted }}>
              Kết quả
            </Text>
            <View
              className="mt-1 min-w-[80px] items-center justify-center rounded-lg px-2 py-1"
              style={{
                backgroundColor: isPassed ? colors.brand.mintLight : colors.brand.failedLight,
              }}
            >
              <Text
                className="text-[11px] font-black tracking-wide uppercase"
                style={{ color: isPassed ? accent : colors.text.error }}
              >
                {isPassed ? 'Đỗ' : 'Trượt'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View className="mt-2 flex-row items-end justify-between">
        <View
          className="min-w-[100px] items-center rounded-xl px-3 py-2"
          style={{ backgroundColor: colors.background.primary }}
        >
          <Text className="text-[10px] font-bold tracking-wider uppercase" style={{ color: colors.text.muted }}>
            Ngày cấp
          </Text>
          <Text className="mt-0.5 text-sm font-black" style={{ color: colors.brand.primary }}>
            {date}
          </Text>
        </View>

        {qrCodeUrl && (
          <View className="flex-row items-center rounded-2xl bg-white px-3 py-2">
            <View className="mr-2 items-center">
              <Text className="text-sm font-black" style={{ color: '#185bc5' }}>Q-Broker</Text>
              <Text className="text-[9px] font-bold" style={{ color: '#111' }}>Quét mã QR</Text>
              <Text className="text-[9px] font-bold" style={{ color: '#111' }}>để tải app</Text>
            </View>
            <Image
              source={{ uri: qrCodeUrl }}
              style={{ width: 60, height: 60 }}
              contentFit="contain"
            />
          </View>
        )}
      </View>
    </View>
  );
}
