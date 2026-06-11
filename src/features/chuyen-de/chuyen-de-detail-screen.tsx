import { useRouter } from 'expo-router';
import * as React from 'react';
import { ImageBackground, Modal, ScrollView, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import {
  FocusAwareStatusBar,
  Pressable,
  Text,
  View,
} from '@/components/ui';
import { ArrowRight } from '@/components/ui/icons';

type MenuItem = {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  subtitle: string;
  onPress: () => void;
};

function BookIcon() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"
        stroke="#3B82F6"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"
        stroke="#3B82F6"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function MessageIcon() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
        stroke="#F97316"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function MenuCard({ icon, iconBg, title, subtitle, onPress }: MenuItem) {
  return (
    <Pressable
      onPress={onPress}
      className="mx-4 mb-3 flex-row items-center rounded-2xl bg-white p-4 shadow-sm dark:bg-neutral-800"
    >
      <View
        className="mr-4 size-12 items-center justify-center rounded-xl"
        style={{ backgroundColor: iconBg }}
      >
        {icon}
      </View>
      <View className="flex-1">
        <Text className="font-bold text-neutral-800 dark:text-white">{title}</Text>
        <Text className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
          {subtitle}
        </Text>
      </View>
      <ArrowRight color="#9CA3AF" />
    </Pressable>
  );
}

function HeroCard() {
  const { width } = useWindowDimensions();
  const cardWidth = width - 32;

  return (
    <View className="mx-4 mt-4 overflow-hidden rounded-2xl">
      <ImageBackground
        source={require('@/assets/courses/course-1.jpg')}
        style={{ width: cardWidth, height: cardWidth * 0.52 }}
        resizeMode="cover"
      >
        {/* GRESA badge */}
        <View className="absolute top-3 left-3 rounded-sm bg-black/50 px-2 py-0.5">
          <Text className="text-xs font-bold tracking-wider text-white">GRESA</Text>
        </View>

        {/* Tiêu đề khoá học */}
        <View className="absolute inset-x-0 bottom-0 px-4 pb-4">
          <Text className="font-bold text-white" style={{ fontSize: 16, lineHeight: 22 }}>
            Chuyên đề 1: Các quy định pháp luật về kinh doanh bất động sản
          </Text>
        </View>
      </ImageBackground>
    </View>
  );
}

function DevNoticeModal({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        onPress={onClose}
        className="flex-1 items-center justify-center bg-black/50 px-8"
      >
        <View className="w-full max-w-sm rounded-2xl bg-white p-6 dark:bg-neutral-800">
          <Text className="mb-2 text-center text-lg font-bold text-neutral-900 dark:text-white">
            Thông báo
          </Text>
          <Text className="mb-5 text-center text-sm text-neutral-600 dark:text-neutral-300">
            Chức năng đang phát triển
          </Text>
          <Pressable
            onPress={onClose}
            className="items-center rounded-xl bg-blue-700 py-3"
          >
            <Text className="font-semibold text-white">Đã hiểu</Text>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}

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
          icon={<BookIcon />}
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
          icon={<MessageIcon />}
          iconBg="#FFEDD5"
          title="Luyện tập trắc nghiệm"
          subtitle=" Ôn luyện các câu hỏi có lời giải chi tiết  "
          onPress={() => setShowDevNotice(true)}
        />

        {/* Footer */}
        <View className="mt-10 items-center">
          <Text className="tracking-widest text-neutral-400 uppercase" style={{ fontSize: 9 }}>
            Powered by
            {' '}
            <Text className="font-bold text-neutral-500" style={{ fontSize: 9 }}>AUTOMATIONLAND.VN</Text>
          </Text>
        </View>
      </ScrollView>

      <DevNoticeModal
        visible={showDevNotice}
        onClose={() => setShowDevNotice(false)}
      />
    </SafeAreaView>
  );
}
