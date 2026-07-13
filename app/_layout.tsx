import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { theme } from "@/lib/theme";

export { ErrorBoundary } from "expo-router";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.bgElevated },
          headerTintColor: theme.accent,
          headerTitleStyle: { fontWeight: "800", color: theme.text },
          contentStyle: { backgroundColor: theme.bg },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="standard/[id]"
          options={{ title: "Recommended pinout" }}
        />
        <Stack.Screen name="job/new" options={{ title: "New custom job" }} />
        <Stack.Screen name="job/[id]" options={{ title: "Job pin map" }} />
      </Stack>
    </>
  );
}
