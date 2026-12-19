import type { FixListener, LocationProvider } from "./types";

/**
 * Web: use the browser's geolocation directly. expo-location's web layer
 * stalls on iOS Safari even though navigator.geolocation answers in ~1s.
 */
export class RealLocationProvider implements LocationProvider {
  readonly kind = "real" as const;
  private watchId: number | null = null;

  start(onFix: FixListener): Promise<boolean> {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      return Promise.resolve(false);
    }

    return new Promise((resolve) => {
      let settled = false;
      const settle = (granted: boolean) => {
        if (settled) return;
        settled = true;
        resolve(granted);
      };

      this.watchId = navigator.geolocation.watchPosition(
        (position) => {
          settle(true);
          onFix({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracyM: position.coords.accuracy ?? undefined,
          });
        },
        (error) => {
          // Only a refusal means "no permission"; a timeout or a dropped signal
          // keeps the watch alive and the next fix will come.
          settle(error.code !== error.PERMISSION_DENIED);
        },
        { enableHighAccuracy: true, maximumAge: 3000, timeout: 30000 }
      );
    });
  }

  stop(): void {
    if (this.watchId !== null && typeof navigator !== "undefined") {
      navigator.geolocation.clearWatch(this.watchId);
    }
    this.watchId = null;
  }
}