import { Button } from "@/components/Button";
import { Text } from "@/components/Text";
import { appwriteConfig, database } from "@/utils/appwrite";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { TextInput, View } from "react-native";


export default function ChatSettings() {
  const { chat: chatRoomId } = useLocalSearchParams();
  const router = useRouter();
  const [newTitle, setNewTitle] = React.useState("");
  const [isRenaming, setIsRenaming] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  if (!chatRoomId) {
    return <Text>We couldn't find this chat room 🥲</Text>;
  }

  async function handleDeleteChat() {
    try {
      await database.deleteDocument(
        appwriteConfig.db!,
        appwriteConfig.col.chatRooms,
        chatRoomId as string
      );
      router.replace("/(protected)/(tabs)/Chat");
    } catch (error) {
      console.error(error);
    }
  }

  async function handleRenameChat() {
    try {
      setLoading(true);
      await database.updateDocument(
        appwriteConfig.db!,
        appwriteConfig.col.chatRooms,
        chatRoomId as string,
        {
          title: newTitle, // ✅ update the title
        }
      );

      // ✅ Reset rename state
      setIsRenaming(false);
      setNewTitle("");

      // Since your ChatRoomScreen already subscribes to document updates
      // (via client.subscribe), the header will update automatically 🎉
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={{ padding: 16, gap: 16 }}>
      {/* 👇 Override the header title here */}
      <Stack.Screen
        options={{
          headerTitle: "Chat Settings",
        }}
      />

      {/* Rename Section */}
      {!isRenaming ? (
        <Button onPress={() => setIsRenaming(true)}>Rename Chat</Button>
      ) : (
        <View style={{ gap: 10 }}>
          <TextInput
            placeholder="Enter new chat name"
            value={newTitle}
            onChangeText={setNewTitle}
            style={{
              borderWidth: 1,
              borderColor: "gray",
              borderRadius: 8,
              padding: 10,
              color: "white",
            }}
            placeholderTextColor="gray"
          />
          <Button onPress={handleRenameChat}>Confirm Rename</Button>
          <Button
            onPress={() => {
              setIsRenaming(false);
              setNewTitle("");
            }}
            style={{ backgroundColor: "gray" }}
          >
            Cancel
          </Button>
        </View>
      )}

      {/* Delete Section */}
      <Button onPress={handleDeleteChat} style={{ backgroundColor: "red" }}>
        Delete Chat
      </Button>
    </View>
  );
}
 