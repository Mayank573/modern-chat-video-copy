import { IconSymbol } from "@/components/IconSymbol";
import { AntDesign, Feather, Ionicons } from "@expo/vector-icons";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { Tabs } from "expo-router";
import Link from "expo-router/link";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#FF5700',
        animation: 'shift',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerTintColor: "#FF5700",
          tabBarIcon: ({ color }) => <AntDesign name="home" size={24} color="white" />,
        }}
      />
      <Tabs.Screen
        name="Map"
        options={{
          title: 'Map',
          headerTintColor: "#FF5700",
          tabBarIcon: ({ color }) => <Feather name="map" size={24} color="white" />
        }}
      />
      <Tabs.Screen
        name="Chat"
        options={{
          title: 'Chat',
          headerTintColor: "#FF5700",
          headerRight: () => (
            <Link href="/(protected)/(chat)/new-room">
              <IconSymbol name="plus" />
            </Link>
          ),
          tabBarIcon: ({ color }) => <Ionicons name="chatbubble-ellipses-outline" size={24} color="white" />
        }}
      />
      <Tabs.Screen
        name="Profile"
        options={{
          title: 'Profile',
          headerTintColor: "#FF5700",
          tabBarIcon: ({ color }) => <FontAwesome5 name="user" size={24} color="white" /> 
        }}
      />
    </Tabs>
  )
}