import { router } from 'expo-router';
import * as React from 'react';
import { ScrollView, useColorScheme } from 'react-native';
import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';
import {
  ArrowRight,
  Bell,
  Book,
  Headphone,
  Message,
  UserCircle,
} from '@/components/ui/icons';
import { Info } from '@/components/ui/icons/info';
import { translate } from '@/lib/i18n';

export function SupportScreen() {
  const isDark = useColorScheme() === 'dark';

  return (
    <View className="flex-1 bg-slate-50 dark:bg-neutral-950">
      <FocusAwareStatusBar />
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
          {translate('settings.customer.support') || 'Chăm sóc khách hàng'}
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 20,
          paddingBottom: 60,
        }}
        showsVerticalScrollIndicator={false}
      >
        <SupportChannels isDark={isDark} />

        <Text className="mt-3 mb-3 px-1 text-base font-bold text-slate-800 dark:text-neutral-200">
          Chủ đề phổ biến
        </Text>
        <View className="mb-6 flex-row flex-wrap justify-between">
          {[
            { label: 'Tài khoản', Icon: UserCircle },
            { label: 'Hướng dẫn thi', Icon: Book },
            { label: 'Lỗi kỹ thuật', Icon: Headphone },
            { label: 'Quyền lợi OA', Icon: Info },
          ].map(item => (
            <Pressable
              key={item.label}
              className="mb-3 w-[48%] items-center justify-center rounded-2xl border border-neutral-200/60 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
            >
              <View className="mb-3 rounded-xl bg-slate-100 p-3 dark:bg-neutral-800">
                <item.Icon width={26} height={26} color="#4A6B82" />
              </View>
              <Text className="text-center text-sm font-semibold text-slate-800 dark:text-neutral-200">
                {item.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text className="mb-3 px-1 text-base font-bold text-slate-800 dark:text-neutral-200">
          Câu hỏi thường gặp
        </Text>
        <Pressable className="rounded-2xl border border-neutral-200/60 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          <Text className="text-sm font-semibold text-slate-800 dark:text-neutral-200">
            Làm sao để xem lịch sử làm bài?
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

function SupportChannels({ isDark }: { isDark: boolean }) {
  const clr = isDark ? '#A3A3A3' : '#64748B';
  const channels = [
    {
      title: 'Chat với Zalo OA',
      sub: 'Nhận phản hồi nhanh nhất từ admin',
      bg: 'bg-[#32628F]',
      tc: 'text-white',
      sc: 'text-slate-100/80',
      ac: '#FFFFFF',
      Icon: Message,
      iconBg: 'bg-white/10',
    },
    {
      title: 'Quan tâm Zalo OA',
      sub: 'Nhận thông báo trắc nghiệm & cập nhật mới',
      bg: 'bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800',
      tc: 'text-slate-800 dark:text-neutral-100',
      sc: 'text-slate-400',
      ac: clr,
      Icon: Bell,
      iconBg: 'bg-slate-100 dark:bg-neutral-800',
    },
  ];

  return (
    <>
      <Text className="mb-3 px-1 text-base font-bold text-slate-800 dark:text-neutral-200">
        Kênh hỗ trợ chính
      </Text>
      {channels.map(item => (
        <Pressable
          key={item.title}
          className={`mb-3 flex-row items-center justify-between rounded-2xl p-4 shadow-sm ${item.bg}`}
        >
          <View className="flex-1 flex-row items-center pr-2">
            <View className={`mr-4 rounded-full p-3 ${item.iconBg}`}>
              <item.Icon
                width={24}
                height={24}
                color={item.title.startsWith('Chat') ? '#FFFFFF' : '#32628F'}
              />
            </View>
            <View className="flex-1">
              <Text className={`text-base font-bold ${item.tc}`}>
                {item.title}
              </Text>
              <Text className={`text-xs ${item.sc} mt-0.5`}>{item.sub}</Text>
            </View>
          </View>
          <ArrowRight width={18} height={18} color={item.ac} />
        </Pressable>
      ))}
    </>
  );
}
