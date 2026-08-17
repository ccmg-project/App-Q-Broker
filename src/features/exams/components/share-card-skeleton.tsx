import * as React from "react";

import { View } from "@/components/ui";
import { colors } from "@/components/ui/colors";

type ShareCardSkeletonProps = {
  scale?: number;
  isPassed?: boolean;
};

const SKELETON_WIDTH = 360;
const SKELETON_HEIGHT = 540;

/**
 * ShareCardSkeleton - Mirror 100% UI/UX from mini-app
 * Hiển thị trong lúc chờ load ảnh share card
 */
export function ShareCardSkeleton({
  scale = 1,
  isPassed = true,
}: ShareCardSkeletonProps) {
  const bgColor = isPassed
    ? colors.brand.blueLight
    : colors.brand.failedBackground;

  const primaryGlow = isPassed
    ? colors.brand.secondary
    : colors.brand.failedPrimary;

  const secondaryGlow = isPassed
    ? colors.brand.mint
    : colors.brand.failedSecondary;

  const w = SKELETON_WIDTH * scale;
  const h = SKELETON_HEIGHT * scale;

  return (
    <View
      className="overflow-hidden rounded-3xl"
      style={{
        width: w,
        height: h,
        backgroundColor: bgColor,
        paddingHorizontal: 24 * scale,
        paddingVertical: 28 * scale,
        opacity: 0.6,
      }}
    >
      {/* Top decorative glow */}
      <View
        className="absolute rounded-full opacity-20"
        style={{
          width: 160 * scale,
          height: 160 * scale,
          backgroundColor: primaryGlow,
          top: -80 * scale,
          right: -80 * scale,
        }}
      />

      {/* Bottom decorative glow */}
      <View
        className="absolute rounded-full opacity-20"
        style={{
          width: 160 * scale,
          height: 160 * scale,
          backgroundColor: secondaryGlow,
          bottom: -80 * scale,
          left: -80 * scale,
        }}
      />

      {/* VARS Logo placeholder */}
      <View
        className="mb-3 items-center rounded-xl"
        style={{
          height: 40 * scale,
          width: 120 * scale,
          backgroundColor: colors.gray[200],
          opacity: 0.6,
        }}
      />

      {/* Main glass card */}
      <View
        className="flex-1 rounded-3xl border border-white/60 bg-white/80"
        style={{
          paddingHorizontal: 20 * scale,
          paddingVertical: 16 * scale,
          shadowColor: "#202244",
          shadowOffset: { width: 0, height: 12 },
          shadowOpacity: 0.08,
          shadowRadius: 24,
          elevation: 4,
        }}
      >
        {/* Avatar placeholder */}
        <View className="items-center">
          <View
            className="mb-1 items-center justify-center rounded-full"
            style={{
              width: 80 * scale,
              height: 80 * scale,
              backgroundColor: colors.gray[200],
              opacity: 0.5,
            }}
          />

          {/* Name placeholder */}
          <View
            className="mt-3 rounded-lg"
            style={{
              height: 24 * scale,
              width: 160 * scale,
              backgroundColor: colors.gray[200],
              opacity: 0.8,
            }}
          />

          {/* Tier placeholder */}
          <View
            className="mt-2 rounded-md"
            style={{
              height: 14 * scale,
              width: 96 * scale,
              backgroundColor: colors.gray[200],
              opacity: 0.5,
            }}
          />
        </View>

        {/* Watermark placeholder */}
        <View
          className="my-3 items-center justify-center rounded-full"
          style={{
            height: 72 * scale,
            width: 72 * scale,
            backgroundColor: colors.gray[200],
            opacity: 0.3,
          }}
        />

        {/* Achievement label placeholder */}
        <View className="items-center">
          <View
            className="rounded"
            style={{
              height: 12 * scale,
              width: 80 * scale,
              backgroundColor: colors.gray[200],
              opacity: 0.5,
            }}
          />
          <View
            className="mt-2 rounded-lg"
            style={{
              height: 24 * scale,
              width: 256 * scale,
              backgroundColor: colors.gray[200],
              opacity: 0.8,
            }}
          />
          <View
            className="mt-1.5 rounded-lg"
            style={{
              height: 24 * scale,
              width: 192 * scale,
              backgroundColor: colors.gray[200],
              opacity: 0.8,
            }}
          />
        </View>

        {/* Score bar placeholder */}
        <View
          className="mt-3 flex-row items-center justify-between rounded-2xl bg-white/50"
          style={{
            paddingHorizontal: 24 * scale,
            paddingVertical: 14 * scale,
          }}
        >
          {/* Column 1 */}
          <View className="flex-1 items-center">
            <View
              className="rounded"
              style={{
                height: 12 * scale,
                width: 40 * scale,
                backgroundColor: colors.gray[200],
                opacity: 0.6,
              }}
            />
            <View
              className="mt-2 rounded"
              style={{
                height: 20 * scale,
                width: 56 * scale,
                backgroundColor: colors.gray[200],
                opacity: 0.8,
              }}
            />
          </View>

          {/* Column 2 */}
          <View className="flex-1 items-center">
            <View
              className="rounded"
              style={{
                height: 12 * scale,
                width: 48 * scale,
                backgroundColor: colors.gray[200],
                opacity: 0.6,
              }}
            />
            <View
              className="mt-2 rounded"
              style={{
                height: 20 * scale,
                width: 48 * scale,
                backgroundColor: colors.gray[200],
                opacity: 0.8,
              }}
            />
          </View>

          {/* Column 3 */}
          <View className="flex-1 items-center">
            <View
              className="rounded"
              style={{
                height: 12 * scale,
                width: 48 * scale,
                backgroundColor: colors.gray[200],
                opacity: 0.6,
              }}
            />
            <View
              className="mt-2 items-center justify-center rounded-lg"
              style={{
                height: 22 * scale,
                width: 64 * scale,
                backgroundColor: colors.gray[200],
                opacity: 0.8,
              }}
            />
          </View>
        </View>
      </View>

      {/* Footer placeholder */}
      <View className="mt-2 flex-row items-end justify-between">
        <View
          className="items-center rounded-xl"
          style={{
            height: 52 * scale,
            width: 100 * scale,
            backgroundColor: colors.gray[200],
            opacity: 0.6,
            paddingVertical: 10 * scale,
          }}
        >
          <View
            className="rounded"
            style={{
              height: 12 * scale,
              width: 56 * scale,
              backgroundColor: colors.gray[300],
              opacity: 0.5,
            }}
          />
          <View
            className="mt-1 rounded"
            style={{
              height: 16 * scale,
              width: 64 * scale,
              backgroundColor: colors.gray[300],
              opacity: 0.5,
            }}
          />
        </View>
      </View>
    </View>
  );
}
