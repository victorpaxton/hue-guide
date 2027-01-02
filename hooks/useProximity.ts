import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { decideArrival, type Proximity } from "@/lib/arrival";
import { getStops } from "@/lib/content";
import { distanceM } from "@/lib/geo";
import { RealLocationProvider } from "@/lib/location/realLocation";
import { SofaLocationProvider } from "@/lib/location/sofaLocation";
import type { Fix, LocationMode, LocationProvider } from "@/lib/location/types";
import { record } from "@/store/learning";
import type { Stop } from "@/types/heritage";

export type { Proximity } from "@/lib/arrival";

/**
 * Close enough to call the visitor "at Đại Nội".
 *
 * The whole complex is about 600 m across, so anything inside this is on site.
 * Beyond it, naming a nearest stop is still useful — it is the next one you
 * would walk to — but highlighting it as though arrival were imminent is not.
 */
const ON_SITE_M = 800;

/** Steering for the simulated walk. Null unless sofa mode is driving. */
export interface SofaWalk {
  /** What the visitor asked for, not whether the walker is moving right now. */
  running: boolean;
  /** Switched on, but standing still because something on screen is blocking it. */
  blocked: boolean;
  toggle: () => void;
  /**
   * Block or release the walk without changing what the visitor asked for.
   *
   * Idempotent, so callers state the condition on every render rather than
   * trying to detect the moment it changed — which is what made the previous
   * pause/resume pair fragile.
   */
  setHeld: (held: boolean) => void;
  restart: () => void;
  seekToStop: (stopIndex: number) => void;
}

export interface UseProximityResult {
  fix: Fix | null;
  permissionDenied: boolean;
  /** Every stop, nearest first. */
  proximities: Proximity[];
  nearest: Proximity | null;
  /** Whether the visitor is actually at the site rather than reading from afar. */
  onSite: boolean;
  sofa: SofaWalk | null;
}

function createProvider(mode: LocationMode, stops: Stop[]): LocationProvider {
  return mode === "sofa"
    ? new SofaLocationProvider(stops.map((stop) => stop.coords))
    : new RealLocationProvider();
}

/**
 * Tracks position and reports distance to every stop. `onArrive` fires once per
 * outside -> inside transition, which is the foreground equivalent of a geofence
 * enter event.
 */
export function useProximity(
  routeId: string,
  mode: LocationMode,
  onArrive?: (stop: Stop) => void
): UseProximityResult {
  const stops = useMemo(() => getStops(routeId), [routeId]);

  const [fix, setFix] = useState<Fix | null>(null);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [sofaRunning, setSofaRunning] = useState(false);
  const [sofaBlocked, setSofaBlocked] = useState(false);
  const insideIds = useRef<Set<string>>(new Set());
  const providerRef = useRef<LocationProvider | null>(null);

  // Kept in a ref so a changing callback identity never restarts the provider.
  const onArriveRef = useRef(onArrive);
  onArriveRef.current = onArrive;

  useEffect(() => {
    const provider = createProvider(mode, stops);
    providerRef.current = provider;
    let cancelled = false;

    provider
      .start((next) => {
        if (!cancelled) setFix(next);
      })
      .then((started) => {
        if (cancelled) return;
        if (!started) setPermissionDenied(true);
        if (provider instanceof SofaLocationProvider) setSofaRunning(provider.running);
      });

    return () => {
      cancelled = true;
      provider.stop();
      providerRef.current = null;
      insideIds.current.clear();
    };
  }, [mode, stops]);

  const proximities = useMemo(() => {
    if (!fix) return [];
    return stops
      .map((stop) => ({ stop, distanceM: distanceM(fix, stop.coords) }))
      .sort((a, b) => a.distanceM - b.distanceM);
  }, [fix, stops]);

  useEffect(() => {
    const { arrived, nowInside } = decideArrival(proximities, insideIds.current);
    insideIds.current = nowInside;
    if (arrived) {
      record({id:crypto.randomUUID(),story:arrived.id,kind:mode==="real"?"arrival":"simulation"});
      onArriveRef.current?.(arrived);
    }
  }, [proximities,mode]);

  const withSofa = useCallback((act: (provider: SofaLocationProvider) => void) => {
    const provider = providerRef.current;
    if (!(provider instanceof SofaLocationProvider)) return;
    act(provider);
    setSofaRunning(provider.running);
    setSofaBlocked(provider.blocked);
  }, []);

  const sofa = useMemo<SofaWalk | null>(() => {
    if (mode !== "sofa") return null;
    return {
      running: sofaRunning,
      blocked: sofaBlocked,
      toggle: () => withSofa((provider) => (provider.running ? provider.pause() : provider.resume())),
      setHeld: (held) => withSofa((provider) => provider.setHeld(held)),
      restart: () => withSofa((provider) => provider.restart()),
      seekToStop: (stopIndex) => withSofa((provider) => provider.seekToStop(stopIndex)),
    };
  }, [mode, sofaRunning, sofaBlocked, withSofa]);

  const nearest = proximities[0] ?? null;

  return {
    fix,
    permissionDenied,
    proximities,
    nearest,
    onSite: nearest !== null && nearest.distanceM <= ON_SITE_M,
    sofa,
  };
}
