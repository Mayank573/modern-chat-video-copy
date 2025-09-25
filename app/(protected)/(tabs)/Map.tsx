// app/(protected)/(tabs)/Map.tsx
import React from "react";
import { View, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import Map from "@/components/Map";

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Map" }} />
      <Map />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
