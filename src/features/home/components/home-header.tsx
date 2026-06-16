import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUniwind } from 'uniwind';

import { colors, Pressable, Text, View } from '@/components/ui';
import { Menu as MenuIcon } from '@/components/ui/icons';
import { translate } from '@/lib/i18n';

type HomeHeaderProps = {
  userName?: string;
  onMenuPress?: () => void;
};

export function HomeHeader({ userName = 'Khách', onMenuPress }: HomeHeaderProps) {
  const insets = useSafeAreaInsets();
  const { theme } = useUniwind();
  const iconColor = theme === 'dark' ? colors.white : colors.neutral[900];

  return (
    <View
      className="border-b border-neutral-200 bg-white px-4 pb-4 dark:border-neutral-700 dark:bg-neutral-800"
      style={{ paddingTop: insets.top + 8 }}
    >
      <View className="flex-row items-center gap-4">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="menu"
          onPress={onMenuPress}
          hitSlop={8}
          className="size-10 items-center justify-center"
        >
          <MenuIcon color={iconColor} width={26} height={26} />
        </Pressable>

        <View className="flex-1">
          <Text className="text-xl font-bold text-neutral-900 dark:text-white">
            {translate('home.greetingTitle', { name: userName })}
          </Text>
          <Text className="text-sm text-neutral-500 dark:text-neutral-400">
            {translate('home.greetingQuestion')}
          </Text>
          <Text className="text-sm text-neutral-500 dark:text-neutral-400">
            {translate('home.greetingHint')}
          </Text>
        </View>
      </View>
    </View>
  );
}
