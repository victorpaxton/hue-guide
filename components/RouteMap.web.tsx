import { MapUnavailable } from "@/components/MapUnavailable";
import type { Fix } from "@/lib/location/types";
import type { Lang, Stop } from "@/types/heritage";

export interface RouteMapProps {
  stops: Stop[];
  lang: Lang;
  fix: Fix | null;
  nearestStopId?: string;
  stampedIds: string[];
  onSelectStop: (stop: Stop) => void;
}

/**
 * MapLibre's React Native binding is native-only: it resolves to native view
 * managers that do not exist on web, which fails the bundle outright rather
 * than degrading.
 *
 * The browser is a convenience for reviewing screens, not a target — so the map
 * states plainly that it needs a device instead of pulling in MapLibre GL JS to
 * serve a platform nobody ships to.
 */
export function RouteMap({ lang }: RouteMapProps) {
  return <MapUnavailable lang={lang} reason="mapNativeOnly" />;
}
