// app/(protected)/_layout.tsx
import { Redirect, Slot } from "expo-router";
import { useAuth } from "@clerk/clerk-expo";

export default function ProtectedLayout() {
  const { isSignedIn, isLoaded } = useAuth();

  // Don’t render until Clerk knows auth state
  if (!isLoaded) return null;

  if (!isSignedIn) {
    return <Redirect href="/(auth)/sign-in" />;
  }

  return <Slot />;
}
