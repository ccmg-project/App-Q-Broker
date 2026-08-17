import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";
import Icon from "react-native-remix-icon";
import { AuthGuard } from "@/components/guards/auth-guard";

import colors from "@/components/ui/colors";
import { AiAssistant } from "@/features/ai-assistant";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const activeColor = isDark ? colors.selectedIcon : colors.selectedIcon;
  const inactiveColor = isDark ? colors.unselectedIcon : colors.unselectedIcon;

  return (
    <AuthGuard protectedRoute>
      <Tabs
        screenOptions={{
          tabBarLabelStyle: { fontSize: 11 },
          tabBarActiveTintColor: activeColor,
          tabBarInactiveTintColor: inactiveColor,
          sceneStyle: { backgroundColor: "transparent" },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Trang chủ",
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Icon
                name={focused ? "home-4-fill" : "home-4-line"}
                color={focused ? activeColor : inactiveColor}
                size={24}
              />
            ),
            tabBarButtonTestID: "trang-chu-tab",
          }}
        />

        <Tabs.Screen
          name="topics"
          options={{
            title: "Chuyên đề",
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Icon
                name={focused ? "book-open-fill" : "book-open-line"}
                color={focused ? activeColor : inactiveColor}
                size={24}
              />
            ),
            tabBarButtonTestID: "topics-tab",
          }}
        />

        <Tabs.Screen
          name="exams"
          options={{
            title: "Trắc nghiệm",
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Icon
                name={focused ? "edit-2-fill" : "edit-2-line"}
                color={focused ? activeColor : inactiveColor}
                size={24}
              />
            ),
            tabBarButtonTestID: "exams-tab",
          }}
        />

        <Tabs.Screen
          name="essays"
          options={{
            title: "Tự luận",
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Icon
                name={focused ? "file-text-fill" : "file-text-line"}
                color={focused ? activeColor : inactiveColor}
                size={24}
              />
            ),
            tabBarButtonTestID: "essays-tab",
          }}
        />

        <Tabs.Screen
          name="account"
          options={{
            title: "Tài khoản",
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <Icon
                name={focused ? "user-fill" : "user-line"}
                color={focused ? activeColor : inactiveColor}
                size={24}
              />
            ),
            tabBarButtonTestID: "account-tab",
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
        <Tabs.Screen
          name="history"
          options={{
            href: null,
            headerShown: false,
          }}
        />
        <Tabs.Screen
          name="code-of-ethics"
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
