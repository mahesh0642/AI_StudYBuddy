import { useAuthStore } from "@/features/auth/auth";
import { Redirect, Stack } from "expo-router";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function AppLayout() {
  const session = useAuthStore((state) => state.session);
  const initialized = useAuthStore((state) => state.initialized);

  // Avoid redirect loops: while auth is initializing, don't redirect.
  if (!initialized) return null;

  // Redirect unauthenticated users to login.
  if (!session) return <Redirect href="/(auth)/login" />;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
