import Icon from 'react-native-remix-icon';
import { useRouter } from 'expo-router';
import * as React from 'react';
import {
  Pressable,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Text } from '@/components/ui';
import { UnderDevelopmentModal } from '@/components/under-development-modal';
import { translate } from '@/lib/i18n';

type IconName =
  | 'verified-badge-line'
  | 'tools-line'
  | 'file-list-3-line'
  | 'scales-3-line'
  | 'vip-crown-line'
  | 'time-line'
  | 'close-circle-line'
  | 'bookmark-line'
  | 'apps-line';

type QuickActionItem = {
  id: string;
  label: string;
  icon: IconName;
  path: string;
  bgColor: string;
  iconColor: string;
};

const CELL_HEIGHT = 96;
const ICON_BG_RATIO = 0.42;
const ICON_SIZE_RATIO = 0.5;
const HORIZONTAL_GAP = 12;

// Bảng các hành động nhanh hiển thị trên Trang chủ, hỗ trợ thu gọn lưới và các chức năng mới
export function NavigationGrid() {
  const router = useRouter();
  const [isDevModalVisible, setIsDevModalVisible] = React.useState(false);
  const { width: screenWidth } = useWindowDimensions();
  const cellWidth = (screenWidth - 32 - HORIZONTAL_GAP * 2) / 3;
  const iconBgSize = cellWidth * ICON_BG_RATIO;
  const [isExpanded, setIsExpanded] = React.useState(false);

  // Shared values điều khiển hiệu ứng "tách giấy": height + opacity + translateY
  const expandProgress = useSharedValue(0);

  React.useEffect(() => {
    expandProgress.value = withTiming(isExpanded ? 1 : 0, {
      duration: 350,
      easing: Easing.bezier(0.42, 0, 0.58, 1),
    });
  }, [isExpanded, expandProgress]);

  const hiddenRowAnimatedStyle = useAnimatedStyle(() => {
    const progress = expandProgress.value;
    return {
      height: CELL_HEIGHT * progress,
      opacity: progress,
      marginTop: HORIZONTAL_GAP * progress,
      transform: [{ translateY: (1 - progress) * -8 }],
      overflow: 'hidden',
    };
  });

  // Danh mục đầy đủ tất cả các hành động nhanh trên hệ thống, được sắp xếp để Câu sai và Đánh dấu ở cuối
  const quickActions: QuickActionItem[] = [
    {
      id: 'verification',
      label: translate('home.verification'),
      icon: 'verified-badge-line',
      path: '',
      bgColor: '#EEF2FF',
      iconColor: '#4F46E5',
    },
    {
      id: 'utilities',
      label: translate('home.utilities'),
      icon: 'tools-line',
      path: '',
      bgColor: '#FDF2F8',
      iconColor: '#DB2777',
    },
    {
      id: 'registration',
      label: translate('home.registration'),
      icon: 'file-list-3-line',
      path: '/registration',
      bgColor: '#F1F5F9',
      iconColor: '#475569',
    },
    {
      id: 'codeOfEthics',
      label: translate('home.codeOfEthics'),
      icon: 'scales-3-line',
      path: '/code-of-ethics',
      bgColor: '#ECFDF5',
      iconColor: '#059669',
    },
    {
      id: 'vip',
      label: translate('home.vip'),
      icon: 'vip-crown-line',
      path: '',
      bgColor: '#FFEDD5',
      iconColor: '#EA580C',
    },
    {
      id: 'history',
      label: translate('home.history'),
      icon: 'time-line',
      path: '/history',
      bgColor: '#FEF9C3',
      iconColor: '#CA8A04',
    },
    {
      id: 'wrongQuestions',
      label: translate('home.wrong-answers'),
      icon: 'close-circle-line',
      path: '/wrong-questions',
      bgColor: '#FFF1F2',
      iconColor: '#E11D48',
    },
    {
      id: 'bookmarks',
      label: translate('home.bookmark'),
      icon: 'bookmark-line',
      path: '/bookmarks',
      bgColor: '#F0F9FF',
      iconColor: '#0284C7',
    },
  ];

  const getActionById = (id: string) =>
    quickActions.find((a) => a.id === id)!;

  // Hàng 1: Luôn hiển thị, không đổi
  const row1Items = [
    getActionById('verification'),
    getActionById('utilities'),
    getActionById('registration'),
  ];

  // Hàng ẩn (chèn giữa): chỉ xuất hiện khi mở rộng, hiệu ứng giấy tách ra
  const hiddenRowItems = [
    getActionById('wrongQuestions'),
    getActionById('bookmarks'),
    getActionById('history'),
  ];

  // Hàng 2: Luôn hiển thị ở dưới cùng, bị đẩy xuống khi hàng ẩn mở ra
  const MORE_ACTION: QuickActionItem = {
    id: 'more',
    label: translate('home.more'),
    icon: 'apps-line',
    path: 'more_toggle',
    bgColor: '#F8FAFC',
    iconColor: '#64748B',
  };
  const LESS_ACTION: QuickActionItem = {
    id: 'less',
    label: translate('home.less'),
    icon: 'apps-line',
    path: 'less_toggle',
    bgColor: '#F8FAFC',
    iconColor: '#64748B',
  };
  const row2Items = [
    getActionById('codeOfEthics'),
    getActionById('vip'),
    isExpanded ? LESS_ACTION : MORE_ACTION,
  ];

  // Xử lý sự kiện click của từng ô hành động nhanh
  const handleActionPress = (action: QuickActionItem) => {
    if (action.path === 'more_toggle') {
      setIsExpanded(true);
    } else if (action.path === 'less_toggle') {
      setIsExpanded(false);
    } else if (action.path === '') {
      setIsDevModalVisible(true);
    } else {
      router.push(action.path as never);
    }
  };

  // Kết xuất một hàng 3 cột gồm các ô hành động nhanh
  const renderRow = (items: QuickActionItem[]) => (
    <View className="flex-row" style={{ gap: HORIZONTAL_GAP }}>
      {items.map((action) => (
        <Pressable
          key={action.id}
          accessibilityRole="button"
          onPress={() => handleActionPress(action)}
          style={{
            flex: 1,
            height: CELL_HEIGHT,
            borderRadius: 12,
            backgroundColor: 'white',
          }}
          className="items-center justify-center active:opacity-80"
        >
          <View
            style={{
              width: iconBgSize,
              height: iconBgSize,
              borderRadius: iconBgSize * 0.30,
              backgroundColor: action.bgColor,
              marginBottom: 6,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon
              name={action.icon}
              size={iconBgSize * ICON_SIZE_RATIO}
              color={action.iconColor}
              fallback={null}
            />
          </View>
          <Text
            numberOfLines={2}
            className="px-1 text-center text-[11px] font-bold leading-tight text-[#202244]"
          >
            {action.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );

  return (
    <View className="mt-4 mb-2">
      {/* Hàng 1: Cố định, không đổi */}
      {renderRow(row1Items)}

      {/* Hàng ẩn: luôn render để animate height/opacity/translateY mượt mà */}
      <Animated.View style={hiddenRowAnimatedStyle}>
        {renderRow(hiddenRowItems)}
      </Animated.View>

      {/* Hàng 2: Đáy, tự đẩy xuống theo hàng ẩn */}
      <View style={{ marginTop: HORIZONTAL_GAP }}>{renderRow(row2Items)}</View>

      <UnderDevelopmentModal
        visible={isDevModalVisible}
        onClose={() => setIsDevModalVisible(false)}
      />
    </View>
  );
}