import { Button } from "@/components/Button";
import { Text } from "@/components/Text";
import { useAuth, useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { Image, TouchableOpacity, View } from "react-native";

export default function Profile() {
  const { signOut, sessionId } = useAuth();
  console.log("Current sessionId:", sessionId);
  const { user, isLoaded } = useUser();
  const router = useRouter();

  const passkeys = user?.passkeys ?? [];

  const handleSignOut = async () => {
    try {
      console.log("Signing out current session...");
      await signOut(); // clears Clerk session
      console.log("Signed out. Redirecting...");
      router.replace("/(auth)/sign-in"); // take user to auth flow
    } catch (error) {
      console.error("Error during sign out:", error);
    }
  };

  if (!isLoaded) {
    return null;
  }

  return (
    <View style={{ flex: 1, alignItems: "center", gap: 16, padding: 16 }}>
      {/* Profile picture */}
      <Image
        source={{ uri: user?.imageUrl }}
        style={{ width: 100, height: 100, borderRadius: 50 }}
      />

      {/* Name + Email */}
      <View style={{ alignItems: "center" }}>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>
          {user?.fullName}
        </Text>
        <Text style={{ fontSize: 16, color: "gray" }}>
          {user?.emailAddresses[0]?.emailAddress}
        </Text>
      </View>

      {/* Sign out */}
      <Button onPress={handleSignOut}>Sign Out</Button>

      {/* Passkeys */}
      <View style={{ width: "100%", gap: 16, marginTop: 32 }}>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>Passkeys</Text>

        {passkeys.length === 0 && (
          <Text style={{ fontSize: 16, color: "gray" }}>No passkeys found</Text>
        )}

        {passkeys.map((passkey) => (
          <View key={passkey.id} style={{ marginBottom: 12 }}>
            <Text>
              ID: <Text style={{ color: "gray" }}>{passkey.id}</Text>
            </Text>
            <Text>
              Name: <Text style={{ color: "gray" }}>{passkey.name}</Text>
            </Text>
            <Text>
              Created:{" "}
              <Text style={{ color: "gray" }}>
                {passkey.createdAt.toDateString()}
              </Text>
            </Text>
            <Text>
              Last Used:{" "}
              <Text style={{ color: "gray" }}>
                {passkey.lastUsedAt?.toDateString()}
              </Text>
            </Text>
            <TouchableOpacity onPress={() => passkey.delete()}>
              <Text style={{ color: "red" }}>Delete</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* Button to add new passkey */}
        <Button
          onPress={async () => {
            try {
              await user?.createPasskey();
              console.log("Passkey created");
            } catch (error) {
              console.error(error);
            }
          }}
        >
          Add Passkey
        </Button>
      </View>
    </View>
  );
}
