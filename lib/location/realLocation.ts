import * as Location from "expo-location";

import type { FixListener, LocationProvider } from "./types";
import { Platform } from "react-native";

/**
 * Foreground GPS. Background geofencing is a later upgrade and lands behind
 * this same interface — it needs a dev build, so it cannot be tested in Expo Go.
 */
export class RealLocationProvider implements LocationProvider {
  readonly kind = "real" as const;
  private subscription: Location.LocationSubscription | null = null;

  async start(onFix: FixListener): Promise<boolean> {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") return false;

    this.subscription = await Location.watchPositionAsync(
      {
        accuracy: Platform.OS === "web" ? Location.Accuracy.Balanced : Location.Accuracy.High,
        timeInterval: 3000,
        distanceInterval: 5,
      },
      (location) =>
        onFix({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          accuracyM: location.coords.accuracy ?? undefined,
        })
    );
    return true;
  }

  stop(): void {
    this.subscription?.remove();
    this.subscription = null;
  }
}
