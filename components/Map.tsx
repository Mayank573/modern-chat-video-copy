// components/Map.tsx
import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import Mapbox, { Camera, LocationPuck, MapView } from "@rnmapbox/maps";
import * as Location from "expo-location";
import { LogBox } from "react-native";

LogBox.ignoreLogs([
  "ViewTagResolver" // 👈 hides the Mapbox tag warning
]);

Mapbox.setAccessToken(process.env.EXPO_PUBLIC_MAPBOX_KEY || "");

export default function Map() {
  const [mapReady, setMapReady] = useState(false);
  const [locationGranted, setLocationGranted] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        setLocationGranted(true);
      } else {
        console.warn("Permission to access location was denied");
      }
    })();
  }, []);

  if (!locationGranted) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF5700" />
      </View>
    );
  }

  return (
    <MapView
      style={StyleSheet.absoluteFillObject}
      styleURL="mapbox://styles/mapbox/dark-v11"
      onDidFinishLoadingMap={() => setMapReady(true)}
    >
      {mapReady && (
        <>
          {/* Camera follows user location */}
          <Camera followZoomLevel={15} followUserLocation />

          {/* Show live user location */}
          <LocationPuck
            puckBearingEnabled
            puckBearing="heading"
            pulsing={{ isEnabled: true }}
          />
        </>
      )}
    </MapView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
