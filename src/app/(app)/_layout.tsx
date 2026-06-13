import { Tabs } from 'expo-router';
import { useColorScheme } from 'react-native';

import colors from '@/components/ui/colors';
import {
  Book as BookIcon,
  Home as HomeIcon,
  Settings as SettingsIcon,
} from '@/components/ui/icons';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const activeColor = isDark ? colors.white : colors.black;
  const inactiveColor = isDark ? colors.white : colors.black;
  const tabBarBackground = isDark ? colors.darkBackground : colors.white;

  return (
    <Tabs
      screenOptions={{
        tabBarLabelStyle: { fontSize: 11 },
        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: inactiveColor,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Trang chủ',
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
        name="chuyen-de-chi-tiet/[id]"
        options={{ href: null, headerShown: false }}
      />

      <Tabs.Screen
        name="bai-hoc-ly-thuyet/[id]"
        options={{ href: null, headerShown: false }}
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
    </Tabs>
  );
}
