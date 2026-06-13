import { Tabs } from 'expo-router';

import {
  Book as BookIcon,
  Home as HomeIcon,
  Settings as SettingsIcon,
} from '@/components/ui/icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarLabelStyle: { fontSize: 11 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Trang chủ',
          tabBarIcon: ({ color }) => <HomeIcon color={color} />,
          tabBarButtonTestID: 'trang-chu-tab',
        }}
      />

      <Tabs.Screen
        name="chuyen-de"
        options={{
          title: 'Chuyên đề',
          headerShown: false,
          tabBarIcon: ({ color }) => <BookIcon color={color} />,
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
          tabBarIcon: ({ color }) => <SettingsIcon color={color} />,
          tabBarButtonTestID: 'settings-tab',
        }}
      />
    </Tabs>
  );
}
