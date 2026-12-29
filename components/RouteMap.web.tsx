import "maplibre-gl/dist/maplibre-gl.css";

import { router } from "expo-router";
import type { GeoJSONSource, Map as MlMap } from "maplibre-gl";
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { useNarration } from "@/components/NarrationProvider";
import { TourViews } from "@/components/TourViews";
import { MapStopLabel, StopSeal, WalkerMarker } from "@/components/MapMarkers";

import { TourControls } from "@/components/TourControls";
import { heritageMap, tourBuildings } from "@/constants/heritageMap";
import { colors, radius } from "@/constants/theme";
import { useTourCamera } from "@/hooks/useTourCamera";
import type { TourFrame } from "@/lib/tourCamera";
import { t } from "@/lib/content";
import { panoramaUrl } from "@/lib/panorama";
import { circleRing } from "@/lib/geo";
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

const overview = {
  padding: { top: 52, bottom: 82, left: 26, right: 26 },
  maxZoom: 17,
  duration: 0,
};

type GL = typeof import("maplibre-gl");

/**
 * Web version of the route map, using MapLibre GL JS.
 *
 * `maplibre-gl` touches `window` on import, and the static export pre-renders
 * pages in Node, so the library is loaded inside an effect. The CSS import at
 * the top is safe to do statically.
 */
export function RouteMap({
  stops,
  fullscreen = false,
  hidden = false,
  lang,
  fix,
  nearestStopId,
  playingStopId,
  stampedIds,
  onSelectStop,
}: RouteMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MlMap | null>(null);
  const [ready, setReady] = useState<{ gl: GL; map: MlMap } | null>(null);
  const [preview, setPreview] = useState<string>();
  const focused = stops.find((stop) => stop.id === (preview ?? playingStopId ?? nearestStopId));

  const move = useCallback(
    (frame: TourFrame | null, duration: number) => {
      const map = ready?.map;
      if (!map) return;
      if (frame) {
        const { center, pitch, bearing, zoom } = frame;
        map.easeTo({
          center,
          pitch,
          bearing,
          zoom,
          duration,
          // Keep a steady pace between fixes rather than braking at every tick.
          ...(frame.easing === "linear" ? { easing: (t: number) => t } : {}),
        });
      } else {
        const bounds = new ready.gl.LngLatBounds();
        stops.forEach(({ coords }) => bounds.extend([coords.longitude, coords.latitude]));
        map.easeTo({ ...map.cameraForBounds(bounds, overview), bearing: 0, pitch: 0, duration });
      }
    },
    [ready, stops],
  );
  const tour = useTourCamera(stops, fix, playingStopId, !!ready, move, fullscreen);
  const { release, tilted } = tour;
  const coverage = stops.filter((stop) => panoramaUrl(stop.id)).length;
  const { activeStopId, playStop } = useNarration();
  const selectView = (view: string) => {
    if (view === "360°") {
      const stop =
        stops.find((item) => item.id === activeStopId) ??
        stops.find((item) => item.id === nearestStopId) ??
        stops[0];
      if (activeStopId !== stop.id) playStop(stop.id);
      router.push({ pathname: "/tour", params: { id: stop.id } });
      return;
    }
    if (tilted !== (view === "3D")) tour.toggle();
    else if (tour.exploring) tour.recenter();
  };

  useEffect(() => {
    if (!ready || !tilted) return;
    const { map } = ready;
    map.addLayer(tourBuildings, "street-names");
    const explore = (event: { originalEvent?: unknown }) => {
      if (event.originalEvent) release();
    };
    map.on("movestart", explore);
    map.on("dragstart", release);
    return () => {
      map.off("movestart", explore);
      map.off("dragstart", release);
      if (map.getLayer(tourBuildings.id)) map.removeLayer(tourBuildings.id);
    };
  }, [ready, release, tilted]);

  const routeLine = useMemo<GeoJSON.Feature>(
    () => ({
      type: "Feature",
      properties: {},
      geometry: {
        type: "LineString",
        coordinates: stops.map((s) => [s.coords.longitude, s.coords.latitude]),
      },
    }),
    [stops],
  );

  const radii = useMemo<GeoJSON.FeatureCollection>(
    () => ({
      type: "FeatureCollection",
      features: stops.map((s) => ({
        type: "Feature",
        properties: { id: s.id },
        geometry: {
          type: "Polygon",
          coordinates: [circleRing(s.coords, s.triggerRadiusM)],
        },
      })),
    }),
    [stops],
  );

  // Create the map once.
  useEffect(() => {
    let cancelled = false;

    (async () => {
      const mod = await import("maplibre-gl");
      // Metro may expose the library as `default` or directly on the namespace.
      const gl = ((mod as unknown as { default?: GL }).default ?? mod) as GL;
      gl.setWorkerUrl("/maplibre-gl-worker.mjs");
      if (cancelled || !containerRef.current) return;

      const lngs = stops.map((s) => s.coords.longitude);
      const lats = stops.map((s) => s.coords.latitude);
      const bounds: [number, number, number, number] = [
        Math.min(...lngs),
        Math.min(...lats),
        Math.max(...lngs),
        Math.max(...lats),
      ];

      const map = new gl.Map({
        container: containerRef.current,
        style: heritageMap,
        bounds,
        // Leave space for the floating name and two lines of attribution.
        fitBoundsOptions: overview,
        attributionControl: { compact: true },
        // The map sits inside a scrolling page: without this, one-finger
        // drags on a phone pan the map and the page can't be scrolled.
        cooperativeGestures: true,
        locale:
          lang === "vi"
            ? {
                "CooperativeGesturesHandler.WindowsHelpText":
                  "Giữ Ctrl và cuộn để thu phóng bản đồ",
                "CooperativeGesturesHandler.MacHelpText": "Giữ ⌘ và cuộn để thu phóng bản đồ",
                "CooperativeGesturesHandler.MobileHelpText":
                  "Dùng hai ngón tay để di chuyển bản đồ",
              }
            : undefined,
      });
      mapRef.current = map;

      map.on("load", () => {
        map.addSource("stop-radii", { type: "geojson", data: radii });
        map.addLayer({
          id: "stop-radii-fill",
          type: "fill",
          source: "stop-radii",
          paint: { "fill-color": colors.map.radiusFill },
        });
        map.addLayer({
          id: "stop-radii-line",
          type: "line",
          source: "stop-radii",
          paint: { "line-color": colors.map.radiusStroke, "line-width": 1 },
        });

        map.addSource("route-line", { type: "geojson", data: routeLine });
        map.addLayer({
          id: "route-line-halo",
          type: "line",
          source: "route-line",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: { "line-color": colors.neutral.card, "line-width": 6 },
        });
        map.addLayer({
          id: "route-line-stroke",
          type: "line",
          source: "route-line",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: { "line-color": colors.primary.indigo, "line-width": 3, "line-dasharray": [3, 2] },
        });

        setReady({ gl, map });
      });
    })();

    const observer = new ResizeObserver(() => mapRef.current?.resize());
    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      cancelled = true;
      observer.disconnect();
      mapRef.current?.remove();
      mapRef.current = null;
      setReady(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the geometry current if the stops change.
  useEffect(() => {
    const map = mapRef.current;
    if (!ready || !map) return;
    (map.getSource("stop-radii") as GeoJSONSource | undefined)?.setData(radii);
    (map.getSource("route-line") as GeoJSONSource | undefined)?.setData(routeLine);
  }, [ready, radii, routeLine]);

  return (
    <>
      {!fullscreen && (
        <TourViews
          lang={lang}
          coverage={coverage ? `${coverage}/${stops.length}` : ""}
          active={tilted ? "3D" : "2D"}
          select={selectView}
        />
      )}
      <div
        inert={hidden}
        style={{
          position: "relative",
          height: fullscreen ? "100%" : 348,
          borderRadius: fullscreen ? 0 : radius.card,
          overflow: "hidden",
        }}
      >
        <div ref={containerRef} style={{ height: "100%", width: "100%" }} />
        {ready &&
          stops.map((stop) => (
            <MapPin key={stop.id} {...ready} coords={stop.coords}>
              <button
                type="button"
                aria-label={`${stop.order} · ${t(stop.name, lang)}`}
                onMouseEnter={() => setPreview(stop.id)}
                onMouseLeave={() => setPreview(undefined)}
                onFocus={() => setPreview(stop.id)}
                onBlur={() => setPreview(undefined)}
                onClick={(event) => {
                  event.stopPropagation();
                  onSelectStop(stop);
                }}
                style={{
                  border: 0,
                  background: "transparent",
                  padding: 0,
                  cursor: "pointer",
                  borderRadius: 10,
                }}
              >
                <StopSeal
                  order={stop.order}
                  stamped={stampedIds.includes(stop.id)}
                  nearby={stop.id === nearestStopId}
                  playing={stop.id === playingStopId}
                />
              </button>
            </MapPin>
          ))}
        {ready && fix && (
          <MapPin {...ready} coords={fix} walker>
            <WalkerMarker />
          </MapPin>
        )}
        {focused && <MapStopLabel name={t(focused.name, lang)} />}
        {ready && <TourControls lang={lang} tour={tour} hideToggle={!fullscreen} />}
      </div>
    </>
  );
}

interface MapPinProps {
  gl: GL;
  map: MlMap;
  coords: Stop["coords"];
  walker?: boolean;
  children: ReactNode;
}

// MapLibre positions the host; React owns the same animated artwork as native.
// Moving the walker shouldn't remount a marker or restart its animation.
function MapPin({ gl, map, coords, walker, children }: MapPinProps) {
  const [marker] = useState(() => {
    const element = document.createElement("div");
    element.style.pointerEvents = walker ? "none" : "auto";
    return new gl.Marker({ element, anchor: "center" });
  });
  const { longitude, latitude } = coords;

  useEffect(() => {
    marker.setLngLat([longitude, latitude]);
  }, [marker, longitude, latitude]);

  useEffect(() => {
    marker.addTo(map);
    return () => {
      marker.remove();
    };
  }, [marker, map]);

  return createPortal(children, marker.getElement());
}
