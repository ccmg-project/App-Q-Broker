import { Image } from 'expo-image';
import { router } from 'expo-router';
import * as React from 'react';
import { Alert, ScrollView, Share, useColorScheme } from 'react-native';
import { FocusAwareStatusBar, Pressable, Text, View } from '@/components/ui';
import { ArrowRight } from '@/components/ui/icons';
import { translate } from '@/lib/i18n';

export function InviteScreen() {
  const isDark = useColorScheme() === 'dark';

  const handleShare = async () => {
    try {
      await Share.share({
        message:
          'Tham gia cùng tôi luyện thi chứng chỉ hành nghề môi giới BĐS cực hiệu quả tại đây!',
      });
    }
    catch {
      Alert.alert('Lỗi', 'Không thể chia sẻ liên kết vào lúc này.');
    }
  };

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
          {translate('settings.customer.invite') || 'Mời bạn bè'}
        </Text>

        <View className="w-10" />
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 24,
          paddingBottom: 40,
          alignItems: 'center',
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-8 aspect-16/10 w-full overflow-hidden rounded-[32px] bg-[#f4ebd9] shadow-sm">
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
            }}
            placeholder={null}
            style={{ width: '100%', height: '100%' }}
            className="h-full w-full"
            contentFit="cover"
          />
        </View>
        <Text className="mb-3 px-2 text-center text-xl font-bold text-slate-800 dark:text-neutral-100">
          Mời bạn bè, nhận quà hay
        </Text>

        <Text className="mb-8 px-4 text-center text-[14px]/6 text-slate-500/90 dark:text-neutral-400">
          Chia sẻ ứng dụng với bạn bè để cùng nhau nhận những phần quà hấp dẫn
          từ cộng đồng học tập.
        </Text>

        <Pressable
          className="w-full max-w-[280px] flex-row items-center justify-center gap-2 rounded-full bg-[#C7D7E8] px-10 py-4 shadow-sm active:bg-[#B3C8DD] dark:bg-neutral-800 dark:active:bg-neutral-700"
          onPress={handleShare}
        >
          <Text className="text-base font-bold text-[#2A4D70] dark:text-neutral-200">
            Chia sẻ ngay
          </Text>
          <View className="relative -top-px -rotate-45">
            <ArrowRight
              width={16}
              height={16}
              color={isDark ? '#E5E5E5' : '#2A4D70'}
            />
          </View>
        </Pressable>
      </ScrollView>
    </View>
  );
}
