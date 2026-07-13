import { Redirect } from "expo-router";

export default function Index() {
  // Let the auth-based groups handle routing.
  return (<Redirect href="/(app)/(tabs)" />) as any;
}
