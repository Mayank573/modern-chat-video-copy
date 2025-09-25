// lib/appwrite.ts
import { Client, Databases, Account, Query, ID } from "appwrite";

// Initialize client
const client = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!) 
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

// Services
export const databases = new Databases(client);
export const account = new Account(client);

// Utilities
export { ID, Query };
