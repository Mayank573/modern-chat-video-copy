import { Button } from "@/components/Button";
import { Text } from "@/components/Text";
import {
  isClerkAPIResponseError,
  useSignIn,
  useSSO,
} from "@clerk/clerk-expo";
import { ClerkAPIError } from "@clerk/types";
import * as AuthSession from "expo-auth-session";
import { router } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import * as React from "react";
import { Image, SafeAreaView, View } from "react-native";


WebBrowser.maybeCompleteAuthSession();

export default function SignInScreen() {
  const { startSSOFlow } = useSSO();
  const { signIn, setActive } = useSignIn();
  const [errors, setErrors] = React.useState<ClerkAPIError[]>([]);
  const redirectUrl = AuthSession.makeRedirectUri({
  scheme: "modernchatvideo",
  path: "--/",
});
console.log("Redirect URL:", redirectUrl);


  // Google OAuth
  const handleSignInWithGoogle = React.useCallback(async () => {
  try {
    const res = await startSSOFlow({
      strategy: "oauth_google",
      redirectUrl: AuthSession.makeRedirectUri({
        scheme: "modernchatvideo", // your app scheme
        path: "--/",
      }),
    });

    console.log("Google SSO result:", res);

    const { createdSessionId, signIn, signUp, setActive } = res;

    if (createdSessionId) {
      // ✅ Session created directly
      await setActive!({ session: createdSessionId });
      router.replace("./(tabs)");
    } else if (signIn) {
      // ⚠️ User exists, needs to complete sign-in
      console.log("Additional sign-in required:", signIn);
    } else if (signUp) {
      // ⚠️ New user, needs to complete sign-up
      console.log("Additional sign-up required:", signUp);
    } else {
      console.warn("No session and no signIn/signUp returned");
    }
  } catch (err) {
    if (isClerkAPIResponseError(err)) setErrors(err.errors);
    console.error("Google Sign-in Error:", JSON.stringify(err, null, 2));
  }
}, []);



  // Passkey flow
  const signInWithPasskey = async () => {
    try {
      const signInAttempt = await signIn?.authenticateWithPasskey({
        flow: "discoverable",
      });

      if (signInAttempt?.status === "complete" && setActive) {
        await setActive({ session: signInAttempt.createdSessionId });
      }
    } catch (err) {
      console.error("Passkey Sign-in Error:", JSON.stringify(err, null, 2));
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 0.1 }} />
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 16,
        }}
      >
        <View style={{ gap: 20, alignItems: "center" }}>
          <Image
            source={require("@/assets/images/logo.png")}
            style={{ width: 100, height: 100 }}
          />
          <Text style={{ fontSize: 32, fontWeight: "bold" }}>
            Modern Chat App
          </Text>
          <Text>Sign in to continue</Text>
          {errors.map((error) => (
            <Text key={error.code} style={{ color: "red" }}>
              {error.message}
            </Text>
          ))}
        </View>

        <View style={{ flex: 1 }} />

        <Button
          onPress={signInWithPasskey}
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            marginBottom: 20,
            backgroundColor: "black",
            borderColor: "white",
            borderWidth: 1,
          }}
        >
          <Text style={{ color: "white", fontWeight: "500" }}>
            Sign in with Passkey
          </Text>
        </Button>

        <Button
          onPress={handleSignInWithGoogle}
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            marginBottom: 30,
          }}
        >
          <Image
            source={require("@/assets/images/search.png")}
            style={{ width: 20, height: 20 }}
          />
          <Text style={{ color: "black", fontWeight: "500" }}>
            Sign in with Google
          </Text>
        </Button>
      </View>
    </SafeAreaView>
  );
}
