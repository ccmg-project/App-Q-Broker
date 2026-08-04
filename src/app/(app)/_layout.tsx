import { Tabs } from 'expo-router';
import { useColorScheme } from 'react-native';
import { AuthGuard } from '@/components/guards/auth-guard';

import colors from '@/components/ui/colors';
import {
  Book as BookIcon,
  Essay as EssayIcon,
  Home as HomeIcon,
  PenOnPaper as PenOnPaperIcon,
  Settings as SettingsIcon,
} from '@/components/ui/icons';
import { AiAssistant } from '@/features/ai-assistant';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const activeColor = isDark ? colors.white : colors.black;
  const inactiveColor = isDark ? colors.white : colors.black;
  const tabBarBackground = isDark ? colors.darkBackground : colors.white;

  return (
    <AuthGuard protectedRoute>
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
          name="essays"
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
            tabBarButtonTestID: 'essays-tab',
          }}
        />

        <Tabs.Screen
          name="settings"
          options={{
            title: 'Settings',
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <SettingsIcon
                color={focused ? activeColor : inactiveColor}
                filled={focused}
                backgroundColor={tabBarBackground}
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

        {/* Ranking pages — ẩn khỏi thanh tab nhưng vẫn điều hướng được */}
        <Tabs.Screen
          name="leaderboard"
          options={{
            href: null,
            headerShown: false,
          }}
        />
        <Tabs.Screen
          name="ranking-rules"
          options={{
            href: null,
            headerShown: false,
          }}
        />
      </Tabs>

      <AiAssistant />
    </AuthGuard>
  );
}
