import { Client, Databases } from "react-native-appwrite";

if (!process.env.EXPO_PUBLIC_APPWRITE_APP_ID) {
  throw new Error("EXPO_PUBLIC_APPWRITE_APP_ID is not set");
}

/**
 * Create a db in appwrite and add your collections
 */
const appwriteConfig = {
  endpoint: "https://cloud.appwrite.io/v1",
  projectId: process.env.EXPO_PUBLIC_APPWRITE_APP_ID,
  platform: "com.mayankd.modernchatvideo",
  db: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID,
  col: {
    chatRooms: "689f62fa002920e6f918",
    message: "689f62cf0030422d7074",
    user: "67d59bd40026f76926fd",
  },
};

const client = new Client()
  .setEndpoint(appwriteConfig.endpoint)
  .setProject(appwriteConfig.projectId)
  .setPlatform(appwriteConfig.platform);

const database = new Databases(client);
export { database, appwriteConfig, client };