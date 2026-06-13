import { useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  FocusAwareStatusBar,
  Pressable,
  Text,
  View,
} from '@/components/ui';
import { Book, Message } from '@/components/ui/icons';

import { DevNoticeModal } from './components/dev-notice-modal';
import { HeroCard } from './components/hero-card';
import { MenuCard } from './components/menu-card';
import { PoweredByFooter } from './components/powered-by-footer';

export function ChuyenDeDetailScreen() {
  const router = useRouter();
  const [showDevNotice, setShowDevNotice] = React.useState(false);

  return (
    <SafeAreaView className="flex-1 bg-neutral-100 dark:bg-neutral-900" edges={['top']}>
      <FocusAwareStatusBar />

      {/* Header */}
      <View className="flex-row items-center bg-white px-4 py-3 dark:bg-neutral-800">
        <Pressable onPress={() => router.navigate('/chuyen-de')} className="mr-2 p-1" hitSlop={8}>
          <Text className="text-xl text-blue-800 dark:text-blue-400">←</Text>
        </Pressable>
        <Text className="flex-1 text-center text-base font-bold text-blue-900 dark:text-white">
          Chuyên đề 1
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <HeroCard />

        {/* Section label */}
        <View className="mx-4 mt-6 mb-3 flex-row items-center justify-between">
          <Text className="text-xs font-semibold tracking-widest text-neutral-400 uppercase">
            Lựa chọn phần học
          </Text>
          <Pressable hitSlop={8}>
            <Text className="text-base text-neutral-400">ⓘ</Text>
          </Pressable>
        </View>

        <MenuCard
          icon={<Book color="#3B82F6" width={22} height={22} />}
          iconBg="#DBEAFE"
          title="Bài học lý thuyết"
          subtitle="Học tập các quy định pháp luật chi tiết"
          onPress={() =>
            router.push({
              pathname: '/bai-hoc-ly-thuyet/[id]',
              params: { id: '1' },
            })}
        />

        <MenuCard
          icon={<Message color="#F97316" width={22} height={22} />}
          iconBg="#FFEDD5"
          title="Luyện tập trắc nghiệm"
          subtitle=" Ôn luyện các câu hỏi có lời giải chi tiết  "
          onPress={() => setShowDevNotice(true)}
        />

        <PoweredByFooter className="mt-10 items-center" />
      </ScrollView>

      <DevNoticeModal
        visible={showDevNotice}
        onClose={() => setShowDevNotice(false)}
      />
    </SafeAreaView>
  );
}
