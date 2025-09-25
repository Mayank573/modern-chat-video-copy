import { Client, Databases, ID } from "appwrite";

const client = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

const databases = new Databases(client);

export const createChatroom = async (
  userId: string,
  title: string,
  memberIds: string[],
  isGroup = true
) => {
  const chatroom = await databases.createDocument(
    process.env.EXPO_PUBLIC_APPWRITE_DB_ID!,
    process.env.EXPO_PUBLIC_APPWRITE_CHATROOMS_ID!,
    ID.unique(),
    {
      title,
      description: "",
      members: [...new Set([userId, ...memberIds])],
      admins: [userId],
      isGroup,
      lastMessageId: ""
    }
  );

  return chatroom;
};
