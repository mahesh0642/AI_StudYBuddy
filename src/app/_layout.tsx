import { initAuth, useAuthStore } from "@/features/auth/auth";
import { navigationTheme } from "@/lib/theme";
import { ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import * as SystemUI from "expo-system-ui";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { Uniwind } from "uniwind";
import "../global.css";
import { QueryProvider } from "@/providers/query-provider";

const BACKGROUND = "#101010";

SplashScreen.preventAutoHideAsync();
Uniwind.setTheme("dark");

export default function RootLayout() {
  const initialized = useAuthStore((state) => state.initialized);

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(BACKGROUND);

    // Kick off auth initialization once.
    // `initAuth()` restores session + registers onAuthStateChange.
    const unsubscribe = initAuth();
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (initialized) {
      SplashScreen.hideAsync();
    }
  }, [initialized]);

  if (!initialized) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return (
    <ThemeProvider value={navigationTheme}>
      <QueryProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: BACKGROUND },
        }}
      >
        <Stack.Screen name="(app)" />
        <Stack.Screen name="(auth)" />
      </Stack>
      </QueryProvider>
    </ThemeProvider>
    
  );
}
