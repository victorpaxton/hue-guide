import Constants, { ExecutionEnvironment } from "expo-constants";

import { MapUnavailable } from "@/components/MapUnavailable";
import type { Fix } from "@/lib/location/types";
import type { Lang, Stop } from "@/types/heritage";

export interface RouteMapProps {
  stops: Stop[];
  fullscreen?: boolean;
  hidden?: boolean;
  lang: Lang;
  fix: Fix | null;
  nearestStopId?: string;
  playingStopId?: string;
  stampedIds: string[];
  onSelectStop: (stop: Stop) => void;
}

/**
 * Expo Go ships a fixed set of native modules and MapLibre is not among them.
 *
 * `react-native-maps` *is*, which is why the map worked here before the swap —
 * the cost of leaving Google behind is that the map now needs the APK or a dev
 * build. Everything else on this screen still runs in Expo Go.
 */
const inExpoGo = Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

/**
 * MapLibre cannot merely be *rendered* conditionally — it has to be *imported*
 * conditionally, which is why the implementation lives in its own file.
 *
 * `NativeCameraModule.js` calls `TurboModuleRegistry.getEnforcing("MLRNCameraModule")`
 * at module scope, so the throw happens the moment the package is imported,
 * long before any component renders. A guard inside the component never gets a
 * turn: importing `RouteMapLibre` from the top of this file would take down the
 * whole route tree in Expo Go, which is precisely what it did.
 *
 * Evaluated once at module load rather than per render.
 */
const RouteMapLibre = inExpoGo
  ? null
  : // eslint-disable-next-line @typescript-eslint/no-require-imports
    (require("@/components/RouteMapLibre") as typeof import("@/components/RouteMapLibre"))
      .RouteMapLibre;

/**
 * The walk, seen from above — where the platform can draw it.
 *
 * A thin front door: it decides whether a map is possible at all and hands off
 * to the MapLibre implementation when it is. The web bundle replaces this file
 * wholesale via `RouteMap.web.tsx`.
 */
export function RouteMap(props: RouteMapProps) {
  if (!RouteMapLibre) return <MapUnavailable lang={props.lang} reason="mapNeedsBuild" />;
  return <RouteMapLibre {...props} />;
}
