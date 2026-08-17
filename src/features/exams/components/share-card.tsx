import * as React from "react";

import { Image, Text, View } from "@/components/ui";
import { colors } from "@/components/ui/colors";

import { PASS_THRESHOLD_PERCENTAGE } from "@/lib/exams";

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

// Logo assets - using local imports for React Native
const QBROKER_WATERMARK = require("../../../../assets/logo/qbroker.png");
const VARS_LOGO = require("../../../../assets/var-gresa/Logo_VARS_KVMN.png");

/**
 * ShareCard - Mirror 100% UI/UX from mini-app
 * Render bằng View/Text/Image thuần React Native
 * - Khi isPreview=true: hiển thị bình thường
 * - Khi isPreview=false: đặt off-screen để capture qua react-native-view-shot
 */
export function ShareCard({
  id = "share-card",
  userName,
  userAvatar,
  examName,
  score,
  totalQuestions,
  percentage,
  date,
  timeString = "00:00",
  qrCodeUrl,
  userTier = "Đồng I",
  isPreview = true,
}: ShareCardProps) {
  const isPassed = percentage >= PASS_THRESHOLD_PERCENTAGE;

  // Colors based on pass/fail
  const bgColor = isPassed
    ? colors.brand.blueLight
    : colors.brand.failedBackground;
  const accentColor = isPassed
    ? colors.brand.secondary
    : colors.brand.failedPrimary;
  const mintColor = colors.brand.mint;
  const secondaryAccent = isPassed ? mintColor : colors.brand.failedSecondary;

  const totalLabel = totalQuestions.toString().padStart(2, "0");
  const scoreLabel = score.toString().padStart(2, "0");

  // Container style
  const containerStyle = isPreview
    ? {
        width: SHARE_CARD_WIDTH,
        height: SHARE_CARD_HEIGHT,
      }
    : {
        position: "absolute" as const,
        left: -9999,
        top: 0,
        width: SHARE_CARD_WIDTH,
        height: SHARE_CARD_HEIGHT,
      };

  return (
    <View
      id={id}
      className="overflow-hidden rounded-3xl"
      style={{
        ...containerStyle,
        backgroundColor: bgColor,
        paddingHorizontal: 24,
        paddingVertical: 28,
      }}
    >
      {/* Decorative gradient circles */}
      <View
        className="absolute -top-16 -right-16 rounded-full opacity-30"
        style={{
          width: 160,
          height: 160,
          backgroundColor: accentColor,
        }}
      />
      <View
        className="absolute -bottom-16 -left-16 rounded-full opacity-30"
        style={{
          width: 160,
          height: 160,
          backgroundColor: secondaryAccent,
        }}
      />

      {/* VARS Logo */}
      <View className="mb-3 items-center">
        <Image
          source={VARS_LOGO}
          style={{ height: 40, width: 120 }}
          contentFit="contain"
        />
      </View>

      {/* Main glass card */}
      <View
        className="flex-1 rounded-3xl border border-white/60 bg-white/80 px-5 py-4"
        style={{
          shadowColor: "#202244",
          shadowOffset: { width: 0, height: 16 },
          shadowOpacity: 0.12,
          shadowRadius: 32,
          elevation: 8,
        }}
      >
        {/* Avatar + Name + Tier */}
        <View className="items-center">
          {/* Avatar Container */}
          <View
            className="mb-1 items-center justify-center rounded-full p-1"
            style={{
              backgroundColor: mintColor,
              width: 80,
              height: 80,
            }}
          >
            {userAvatar ? (
              <Image
                source={{ uri: userAvatar }}
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 36,
                  borderWidth: 3,
                  borderColor: "#fff",
                }}
                contentFit="cover"
              />
            ) : (
              <View
                className="items-center justify-center rounded-full"
                style={{
                  width: 72,
                  height: 72,
                  borderWidth: 3,
                  borderColor: "#fff",
                  backgroundColor: colors.brand.accent,
                }}
              >
                <Text
                  className="text-2xl font-bold"
                  style={{ color: colors.brand.secondary }}
                >
                  {userName.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
          </View>

          {/* User Name */}
          <Text
            className="mt-1 text-center text-xl font-black tracking-tight"
            numberOfLines={2}
            style={{ color: colors.brand.primary }}
          >
            {userName}
          </Text>

          {/* Tier */}
          <Text
            className="mt-0.5 text-[10px] font-semibold uppercase tracking-widest opacity-80"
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

        {/* Achievement Label + Exam Name */}
        <View className="items-center">
          <Text
            className="text-[10px] font-bold uppercase tracking-widest opacity-40"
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

        {/* Score Bar */}
        <View className="mt-3 flex-row items-center justify-between rounded-2xl bg-white/50 px-4 py-3">
          {/* Correct */}
          <View className="flex-1 items-center">
            <Text
              className="text-[10px] font-black uppercase tracking-wider"
              style={{ color: colors.text.muted }}
            >
              Đúng
            </Text>
            <Text
              className="mt-1 text-lg font-black"
              style={{ color: accentColor }}
            >
              {scoreLabel}/{totalLabel}
            </Text>
          </View>

          {/* Time */}
          <View className="flex-1 items-center">
            <Text
              className="text-[10px] font-black uppercase tracking-wider"
              style={{ color: colors.text.muted }}
            >
              Thời gian
            </Text>
            <Text
              className="mt-1 text-lg font-black"
              style={{ color: accentColor }}
            >
              {timeString}
            </Text>
          </View>

          {/* Result */}
          <View className="flex-1 items-center">
            <Text
              className="text-[10px] font-black uppercase tracking-wider"
              style={{ color: colors.text.muted }}
            >
              Kết quả
            </Text>
            <View
              className="mt-1 min-w-[80px] items-center justify-center rounded-lg px-2 py-1"
              style={{
                backgroundColor: isPassed
                  ? colors.brand.mintLight
                  : colors.brand.failedLight,
              }}
            >
              <Text
                className="text-[11px] font-black uppercase tracking-wide"
                style={{
                  color: isPassed ? accentColor : colors.text.error,
                }}
              >
                {isPassed ? "Đỗ" : "Trượt"}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View className="mt-2 flex-row items-end justify-between">
        {/* Issue Date */}
        <View
          className="min-w-[100px] items-center rounded-xl px-3 py-2.5"
          style={{ backgroundColor: colors.background.primary }}
        >
          <Text
            className="text-[10px] font-bold uppercase tracking-wider"
            style={{ color: colors.text.muted }}
          >
            Ngày cấp
          </Text>
          <Text
            className="mt-0.5 text-sm font-black"
            style={{ color: colors.brand.primary }}
          >
            {date}
          </Text>
        </View>

        {/* QR Code Section */}
        {qrCodeUrl && (
          <View className="flex-row items-center rounded-2xl bg-white px-3 py-2.5">
            <View className="mr-2 items-center">
              <Text className="text-sm font-black" style={{ color: "#185bc5" }}>
                Q-Broker
              </Text>
              <Text className="text-[9px] font-bold" style={{ color: "#111" }}>
                Quét mã QR
              </Text>
              <Text className="text-[9px] font-bold" style={{ color: "#111" }}>
                để tải app
              </Text>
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
