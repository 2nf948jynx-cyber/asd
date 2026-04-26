import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "@/theme/ThemeProvider";

export default function TabLayout() {
  const { colors } = useAppTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "rgba(17, 24, 39, 0.95)",
          borderTopColor: colors.border,
          height: 74,
          paddingTop: 8,
          borderRadius: 22,
          marginHorizontal: 12,
          marginBottom: 10,
          position: "absolute",
          overflow: "hidden"
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700"
        }
      }}
    >
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
          tabBarIcon: ({ color, size }) => <Ionicons name="person-circle-outline" color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="discover"
        options={{
          title: "Kesfet",
          tabBarIcon: ({ color, size }) => <Ionicons name="compass-outline" color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="home"
        options={{
          title: "Porsuk",
          tabBarIcon: ({ color }) => <Ionicons name="water-outline" color={color} size={24} />
        }}
      />
      <Tabs.Screen
        name="likes"
        options={{
          title: "Begenenler",
          tabBarIcon: ({ color, size }) => <Ionicons name="heart-outline" color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: "Chat",
          tabBarIcon: ({ color, size }) => <Ionicons name="chatbubble-ellipses-outline" color={color} size={size} />
        }}
      />
      <Tabs.Screen name="matches" options={{ href: null }} />
      <Tabs.Screen name="status" options={{ href: null }} />
      <Tabs.Screen name="premium" options={{ href: null }} />
    </Tabs>
  );
}
