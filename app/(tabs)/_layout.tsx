import { SymbolView } from "expo-symbols";
import { Tabs } from "expo-router";
import { theme } from "@/lib/theme";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: theme.bgElevated },
        headerTintColor: theme.text,
        headerTitleStyle: { fontWeight: "800" },
        tabBarStyle: {
          backgroundColor: theme.bgElevated,
          borderTopColor: theme.border,
        },
        tabBarActiveTintColor: theme.copper,
        tabBarInactiveTintColor: theme.textMuted,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Standards",
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: "wrench.and.screwdriver", android: "build", web: "build" }}
              tintColor={color}
              size={24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="jobs"
        options={{
          title: "My jobs",
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: "tray.full", android: "folder", web: "folder" }}
              tintColor={color}
              size={24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: "About",
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: "info.circle", android: "info", web: "info" }}
              tintColor={color}
              size={24}
            />
          ),
        }}
      />
    </Tabs>
  );
}
