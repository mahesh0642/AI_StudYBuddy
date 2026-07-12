import { Redirect } from "expo-router";

export default function Index() {
  // Temporary initial route until auth state is wired
  return <Redirect href="/(auth)/login" />;
}
