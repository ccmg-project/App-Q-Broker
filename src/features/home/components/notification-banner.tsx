import type { ReactNode } from 'react';
import type { LayoutChangeEvent } from 'react-native';

import * as React from 'react';
import { ScrollView } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { Text, View } from '@/components/ui';
import { Bell } from '@/components/ui/icons';

type NotificationBannerProps = {
  onSupportPress?: () => void;
  onCopyLinkPress?: () => void;
};

const SEPARATOR = '      |      ';

const SPEED = 60;

export function NotificationBanner({ onSupportPress, onCopyLinkPress }: NotificationBannerProps) {
  const blink = useSharedValue(0.4);

  React.useEffect(() => {
    blink.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 800 }),
        withTiming(0.4, { duration: 800 }),
      ),
      -1,
      false,
    );
  }, [blink]);

  const blinkStyle = useAnimatedStyle(() => ({ opacity: blink.value }));

  const content = (
    <Text style={{ flexShrink: 0 }} className="text-[13px] text-[#5D4037]">
      ☕ Ủng hộ phát triển ứng dụng
      {' '}
      <Text className="text-[13px] font-bold text-[#2F80ED] underline" onPress={onSupportPress}>
        Ủng hộ ngay
      </Text>
      {SEPARATOR}
      Thông báo lịch thi của sở xây dựng TP Hồ Chí Minh
      {' '}
      <Text className="text-[13px] font-bold text-[#2F80ED] underline" onPress={onCopyLinkPress}>
        Sao chép link
      </Text>
      {SEPARATOR}
    </Text>
  );

  return (
    <View className="mb-3 flex-row items-center overflow-hidden rounded-lg border border-[#FFE0B2] bg-[#FFF2E0] px-3 py-3">

      <View className="mr-3">
        <Animated.View style={blinkStyle}>
          <Bell filled color="#FF6C00" width={18} height={18} />
        </Animated.View>
      </View>

      <Marquee content={content} />
    </View>
  );
}

function Marquee({ content }: { content: ReactNode }) {
  const [width, setWidth] = React.useState(0);
  const offset = useSharedValue(0);

  const onMeasure = (e: LayoutChangeEvent) => {
    setWidth(e.nativeEvent.layout.width);
  };

  React.useEffect(() => {
    if (width === 0) {
      return;
    }
    offset.value = 0;
    offset.value = withRepeat(
      withTiming(-width, {
        duration: (width / SPEED) * 1000,
        easing: Easing.linear,
      }),
      -1,
      false,
    );
  }, [width, offset]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.value }],
  }));

  return (
    <ScrollView
      horizontal
      scrollEnabled={false}
      showsHorizontalScrollIndicator={false}
      style={{ flex: 1 }}
    >
      <Animated.View style={[{ flexDirection: 'row' }, animatedStyle]}>

        <View onLayout={onMeasure} style={{ flexDirection: 'row' }}>
          {content}
        </View>

        <View style={{ flexDirection: 'row' }}>
          {content}
        </View>
      </Animated.View>
    </ScrollView>
  );
}
