import { useRouter } from 'expo-router';
import * as React from 'react';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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
  const insets = useSafeAreaInsets();
  const [showDevNotice, setShowDevNotice] = React.useState(false);

  return (
    <View className="flex-1">
      <FocusAwareStatusBar />

      {/* Header */}
      <View
        className="flex-row items-center border-b border-neutral-200 bg-white px-2 dark:border-neutral-700 dark:bg-neutral-800"
        style={{ paddingTop: insets.top, paddingBottom: 12 }}
      >
        <Pressable onPress={() => router.navigate('/chuyen-de')} className="p-2" hitSlop={8}>
          <Text className="text-lg text-neutral-800 dark:text-white">←</Text>
        </Pressable>
        <Text className="flex-1 text-center text-base font-semibold text-neutral-900 dark:text-white">
          Chuyên đề 1
        </Text>
        <View className="flex-row items-center">
          <Pressable className="p-2" hitSlop={8}>
            <Text className="text-sm text-neutral-600 dark:text-neutral-300">•••</Text>
          </Pressable>
          <Pressable onPress={() => router.navigate('/chuyen-de')} className="p-2" hitSlop={8}>
            <Text className="text-base text-neutral-600 dark:text-neutral-300">✕</Text>
          </Pressable>
        </View>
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
              pathname: '/chuyen-de/bai-hoc-ly-thuyet/[id]',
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
    </View>
  );
}
