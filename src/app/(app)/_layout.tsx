import { Tabs } from 'expo-router';
import { useColorScheme } from 'react-native';

import colors from '@/components/ui/colors';
import {
  Book as BookIcon,
  Essay as EssayIcon,
  Home as HomeIcon,
  PenOnPaper as PenOnPaperIcon,
  UserCircle as UserCircleIcon,
} from '@/components/ui/icons';
import { AiAssistant } from '@/features/ai-assistant';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const activeColor = isDark ? colors.white : colors.black;
  const inactiveColor = isDark ? colors.white : colors.black;
  const tabBarBackground = isDark ? colors.darkBackground : colors.white;

  return (
    <>
      <Tabs
        screenOptions={{
          tabBarLabelStyle: { fontSize: 11 },
          tabBarActiveTintColor: activeColor,
          tabBarInactiveTintColor: inactiveColor,
          sceneStyle: { backgroundColor: 'transparent' },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Trang chủ',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <HomeIcon
                color={focused ? activeColor : inactiveColor}
                filled={focused}
              />
            ),
            tabBarButtonTestID: 'trang-chu-tab',
          }}
        />

        <Tabs.Screen
          name="chuyen-de"
          options={{
            title: 'Chuyên đề',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <BookIcon
                color={focused ? activeColor : inactiveColor}
                filled={focused}
              />
            ),
            tabBarButtonTestID: 'chuyen-de-tab',
          }}
        />

        <Tabs.Screen
          name="trac-nghiem"
          options={{
            title: 'Trắc nghiệm',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <PenOnPaperIcon
                color={focused ? activeColor : inactiveColor}
                filled={focused}
                backgroundColor={tabBarBackground}
              />
            ),
            tabBarButtonTestID: 'trac-nghiem-tab',
          }}
        />

        <Tabs.Screen
          name="tu-luan"
          options={{
            title: 'Tự luận',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <EssayIcon
                color={focused ? activeColor : inactiveColor}
                filled={focused}
                backgroundColor={tabBarBackground}
              />
            ),
            tabBarButtonTestID: 'tu-luan-tab',
          }}
        />

        <Tabs.Screen
          name="settings"
          options={{
            title: 'Tài khoản',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <UserCircleIcon
                color={focused ? activeColor : inactiveColor}
                filled={focused}
              />
            ),
            tabBarButtonTestID: 'settings-tab',
          }}
        />

        {/* Mở từ menu trang chủ — ẩn khỏi thanh tab nhưng vẫn điều hướng được */}
        <Tabs.Screen
          name="lich-su"
          options={{
            href: null,
            headerShown: false,
          }}
        />
      </Tabs>

      <AiAssistant />
    </>
  );
}
