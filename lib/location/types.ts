import type { Coords } from "@/types/heritage";

export type Fix = Coords & {
  /** Reported horizontal accuracy in metres, when the source provides one. */
  accuracyM?: number;
};

export type FixListener = (fix: Fix) => void;

export type LocationMode = "real" | "sofa";

/**
 * The single seam between "where am I" and the rest of the app.
 *
 * Nothing downstream knows whether a fix came from GPS, a geofence callback or
 * a replayed track. That is what makes sofa mode possible, and what keeps the
 * foreground -> background upgrade contained to this folder.
 */
export interface LocationProvider {
  readonly kind: LocationMode;
  /** Resolves false when permission was refused or the source is unavailable. */
  start(onFix: FixListener): Promise<boolean>;
  stop(): void;
}
