import { SignedIn, SignedOut, useUser } from "@clerk/clerk-expo";
import Entypo from '@expo/vector-icons/Entypo';
import { Redirect, Stack } from "expo-router";
import { Link } from "expo-router";
export default function ChatLayout() {
  const { isSignedIn, isLoaded } = useUser();

  // Avoid rendering before Clerk has loaded
  if (!isLoaded || !isSignedIn) {
    return null;
  }

  return <Stack>
    <Stack.Screen name="new-room" options={{title:'New Group', headerLeft:() =>(<Link href='/Chat'><Entypo name="chevron-left" size={24} color="#007AFF" /></Link>),}}/>
  </Stack>;
}
