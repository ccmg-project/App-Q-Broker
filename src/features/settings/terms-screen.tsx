import { router } from 'expo-router';
import * as React from 'react';
import { ScrollView, useColorScheme } from 'react-native';
import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';
import { ArrowRight } from '@/components/ui/icons';
import { translate } from '@/lib/i18n';

export function TermsScreen() {
  const isDark = useColorScheme() === 'dark';

  return (
    <View className="flex-1 bg-slate-50 dark:bg-neutral-950">
      <FocusAwareStatusBar />

      {/* Header Bar */}
      <View className="flex-row items-center justify-between border-b border-neutral-100 bg-white px-4 pt-12 pb-3 dark:border-neutral-800 dark:bg-neutral-900">
        <Pressable
          onPress={() => router.back()}
          className="p-2"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <View className="rotate-180">
            <ArrowRight
              width={22}
              height={22}
              color={isDark ? '#FFFFFF' : '#000000'}
            />
          </View>
        </Pressable>

        <Text className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
          {translate('settings.terms') || 'Điều khoản sử dụng'}
        </Text>

        {/* Layout Balancer */}
        <View className="w-10" />
      </View>

      {/* Content Area with Card Container */}
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 20,
          paddingBottom: 60,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="rounded-[24px] border border-neutral-200/80 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900/50">
          {/* Last Updated Timestamp */}
          <Text className="mb-1 text-sm font-medium text-slate-500/90 dark:text-neutral-400">
            Cập nhật lần cuối: 11/03/2026
          </Text>

          {/* Document Main Title */}
          <Text className="mb-2 text-2xl font-bold text-slate-800 dark:text-neutral-100">
            Điều khoản và Điều kiện
          </Text>

          {/* Underline accent indicator matching UI screenshot line */}
          <View className="mb-6 h-1 w-12 rounded-full bg-slate-300/80 dark:bg-neutral-700" />

          {/* Document body text sections */}
          <View className="space-y-4">
            <Text className="text-[15px]/6 font-normal text-slate-700 dark:text-neutral-300">
              Chào mừng Bạn đến với ÔnThiCCHNMôiGiớiBĐS - ứng dụng luyện thi
              chứng chỉ hành nghề môi giới bất động sản của Công ty TNHH
              AUTOMATION LAND.
            </Text>

            <Text className="text-justify text-[15px]/6 font-normal text-slate-700 dark:text-neutral-300">
              Bạn vui lòng đọc kỹ Điều khoản sử dụng ("Điều khoản") trước khi
              cài đặt và/hoặc sử dụng Ứng dụng hoặc Nền tảng. Việc Bạn cài đặt
              và/hoặc truy cập và/hoặc sử dụng Ứng dụng và/hoặc truy cập Nền
              tảng và/hoặc sử dụng Dịch vụ (như được định nghĩa dưới đây) thông
              qua Ứng dụng và/hoặc Nền tảng được hiểu là Bạn đã đọc, hiểu và
              đồng ý với Điều khoản này.
            </Text>

            <Text className="text-justify text-[15px]/6 font-normal text-slate-700 dark:text-neutral-300">
              Điều khoản này và các Chính sách của AUTOMATION LAND tạo thành
              thỏa thuận pháp lý dưới hình thức điện tử giữa Bạn và AUTOMATION
              LAND ("Hợp đồng"). Hợp đồng áp dụng cho việc Bạn sử dụng Dịch vụ
              được cung cấp bởi AUTOMATION LAND. Nếu Bạn không đồng ý với Điều
              khoản, vui lòng không sử dụng hoặc không tiếp tục sử dụng Ứng dụng
              hoặc Dịch vụ hoặc Nền tảng.
            </Text>

            <Text className="text-justify text-[15px]/6 font-normal text-slate-700 dark:text-neutral-300">
              AUTOMATION LAND có thể điều chỉnh Hợp đồng tại bất kỳ thời điểm
              nào và sẽ thông báo đến Bạn qua hệ thống hoặc các kênh liên lạc
              chính thức.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
