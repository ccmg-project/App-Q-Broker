import type { ComponentType } from 'react';
import type { SvgProps } from 'react-native-svg';

import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Modal as RNModal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUniwind } from 'uniwind';

import { PoweredByFooter } from '@/components/powered-by-footer';
import { colors, Image, Pressable, ScrollView, Text, View } from '@/components/ui';
import {
  Bookmark,
  Chevron,
  Clock,
  Document,
  Home as HomeIcon,
} from '@/components/ui/icons';
import { UnderDevelopmentModal } from '@/components/under-development-modal';
import { translate } from '@/lib/i18n';

const APP_VERSION = '1.0.0';

type HomeMenuProps = {
  visible: boolean;
  onClose: () => void;
  userName?: string;
  avatar?: string;
};

export function HomeMenu({ visible, onClose, userName = 'Khách', avatar }: HomeMenuProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { theme } = useUniwind();
  const iconColor = theme === 'dark' ? colors.neutral[300] : colors.neutral[600];
  const [devModalVisible, setDevModalVisible] = useState(false);

  const goToHistory = () => {
    onClose();
    router.push('/lich-su');
  };

  return (
    <RNModal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View
        className="flex-1 bg-[#eff4f8] dark:bg-[#252728]"
        style={{ paddingTop: insets.top }}
      >
        <View className="px-3 py-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="back"
            onPress={onClose}
            hitSlop={8}
            className="size-10 items-center justify-center"
          >
            <Chevron left color={iconColor} width={26} height={26} />
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="items-center px-5">
            <Image
              source={{ uri: avatar }}
              className="size-28 rounded-full"
              contentFit="cover"
            />
            <Text className="mt-4 text-xl font-bold text-blue-600 dark:text-blue-400">
              {translate('home.greetingTitle', { name: userName })}
            </Text>
          </View>

          <View className="mt-8 gap-4 px-5">
            <MenuCard
              icon={HomeIcon}
              label={translate('home.menuHome')}
              onPress={onClose}
            />
            <MenuCard
              icon={Bookmark}
              label={translate('home.menuFlashcard')}
              onPress={() => setDevModalVisible(true)}
            />
            <MenuCard
              icon={Document}
              label={translate('home.menuDictionary')}
              onPress={() => setDevModalVisible(true)}
            />
            <MenuCard
              icon={Clock}
              label={translate('home.menuHistory')}
              onPress={goToHistory}
            />
          </View>

          <Text className="mt-8 text-center text-sm text-neutral-400 dark:text-neutral-500">
            {translate('home.version', { version: APP_VERSION })}
          </Text>

          <PoweredByFooter className="mt-6 items-center" />
        </ScrollView>

        {/* Thông báo tính năng đang phát triển (Flashcard, Từ điển) */}
        <UnderDevelopmentModal
          visible={devModalVisible}
          onClose={() => setDevModalVisible(false)}
        />
      </View>
    </RNModal>
  );
}

function MenuCard({
  icon: Icon,
  label,
  onPress,
}: {
  icon: ComponentType<SvgProps>;
  label: string;
  onPress: () => void;
}) {
  const { theme } = useUniwind();
  const iconColor = theme === 'dark' ? colors.neutral[300] : colors.neutral[600];

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="items-center rounded-2xl bg-white py-8 dark:bg-neutral-700"
    >
      <Icon color={iconColor} width={28} height={28} />
      <Text className="mt-3 text-base font-semibold text-neutral-800 dark:text-white">
        {label}
      </Text>
    </Pressable>
  );
}
