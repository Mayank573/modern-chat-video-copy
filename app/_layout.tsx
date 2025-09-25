// app/_layout.tsx
import { ClerkProvider, ClerkLoaded } from "@clerk/clerk-expo";
import { passkeys } from "@clerk/expo-passkeys";
import { DarkTheme, ThemeProvider } from "@react-navigation/native";
import { Slot } from "expo-router";
import { tokenCache } from "@/utils/cache";

export default function RootLayout() {
  const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;
  if (!publishableKey) {
    throw new Error("Clerk publishable key is not set");
  }

  return (
    <ClerkProvider
      publishableKey={publishableKey}
      tokenCache={tokenCache}
      __experimental_passkeys={passkeys}
    >
      <ClerkLoaded>
        <ThemeProvider value={DarkTheme}>
          <Slot /> 
        </ThemeProvider>
      </ClerkLoaded>
    </ClerkProvider>
  );
}
