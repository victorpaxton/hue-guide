import "maplibre-gl/dist/maplibre-gl.css";

import type { GeoJSONSource, Map as MlMap, Marker as MlMarker } from "maplibre-gl";
import { useEffect, useMemo, useRef, useState } from "react";

import { colors, fontFamily, radius } from "@/constants/theme";
import { t } from "@/lib/content";
import { circleRing } from "@/lib/geo";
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

/** Same OpenFreeMap style as the native map: no API key. */
const BASEMAP = "https://tiles.openfreemap.org/styles/positron";
const RADIUS_STROKE = "rgba(23, 107, 104, 0.38)";
const RADIUS_FILL = "rgba(23, 107, 104, 0.10)";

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
  lang,
  fix,
  nearestStopId,
  stampedIds,
  onSelectStop,
}: RouteMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MlMap | null>(null);
  const glRef = useRef<GL | null>(null);
  const markersRef = useRef<MlMarker[]>([]);
  const walkerRef = useRef<MlMarker | null>(null);
  const onSelectRef = useRef(onSelectStop);
  const [ready, setReady] = useState(false);

  useEffect(() => { onSelectRef.current = onSelectStop; }, [onSelectStop]);

  const routeLine = useMemo<GeoJSON.Feature>(
    () => ({
      type: "Feature",
      properties: {},
      geometry: {
        type: "LineString",
        coordinates: stops.map((s) => [s.coords.longitude, s.coords.latitude]),
      },
    }),
    [stops]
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
    [stops]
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
      glRef.current = gl;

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
        style: BASEMAP,
        bounds,
        fitBoundsOptions: { padding: 40, maxZoom: 17, duration: 0 },
        attributionControl: { compact: true },
        // The map sits inside a scrolling page: without this, one-finger
        // drags on a phone pan the map and the page can't be scrolled.
        cooperativeGestures: true,
        locale:
          lang === "vi"
            ? {
                "CooperativeGesturesHandler.WindowsHelpText": "Giữ Ctrl và cuộn để thu phóng bản đồ",
                "CooperativeGesturesHandler.MacHelpText": "Giữ ⌘ và cuộn để thu phóng bản đồ",
                "CooperativeGesturesHandler.MobileHelpText": "Dùng hai ngón tay để di chuyển bản đồ",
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
          paint: { "fill-color": RADIUS_FILL },
        });
        map.addLayer({
          id: "stop-radii-line",
          type: "line",
          source: "stop-radii",
          paint: { "line-color": RADIUS_STROKE, "line-width": 1 },
        });

        map.addSource("route-line", { type: "geojson", data: routeLine });
        map.addLayer({
          id: "route-line-stroke",
          type: "line",
          source: "route-line",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: { "line-color": colors.primary.indigo, "line-width": 3 },
        });

        setReady(true);
      });
    })();

    const observer = new ResizeObserver(() => mapRef.current?.resize());
    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      cancelled = true;
      observer.disconnect();
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      walkerRef.current?.remove();
      walkerRef.current = null;
      mapRef.current?.remove();
      mapRef.current = null;
      setReady(false);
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

  // Numbered pins.
  useEffect(() => {
    const map = mapRef.current;
    const gl = glRef.current;
    if (!ready || !map || !gl) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = stops.map((stop) => {
      const isStamped = stampedIds.includes(stop.id);
      const isNearest = stop.id === nearestStopId;
      const onDark = isStamped || isNearest;

      const el = document.createElement("div");
      el.textContent = String(stop.order);
      el.setAttribute("role", "button");
      el.setAttribute("aria-label", `${stop.order} · ${t(stop.name, lang)}`);
      Object.assign(el.style, {
        width: "28px",
        height: "28px",
        borderRadius: "14px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        cursor: "pointer",
        border: `2px solid ${colors.neutral.card}`,
        backgroundColor: isStamped
          ? colors.primary.gold
          : isNearest
            ? colors.primary.indigo
            : colors.neutral.card,
        color: onDark ? colors.neutral.onDark : colors.neutral.textSecondary,
        fontFamily: `${fontFamily.bold}, sans-serif`,
        fontSize: "12px",
        boxShadow: "0 2px 4px rgba(15, 23, 41, 0.25)",
      });
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        onSelectRef.current(stop);
      });

      return new gl.Marker({ element: el, anchor: "center" })
        .setLngLat([stop.coords.longitude, stop.coords.latitude])
        .addTo(map);
    });
  }, [ready, stops, lang, stampedIds, nearestStopId]);

  // Walker position, driven by `fix` (real or simulated).
  useEffect(() => {
    const map = mapRef.current;
    const gl = glRef.current;
    if (!ready || !map || !gl) return;

    if (!fix) {
      walkerRef.current?.remove();
      walkerRef.current = null;
      return;
    }

    if (!walkerRef.current) {
      const el = document.createElement("div");
      Object.assign(el.style, {
        width: "18px",
        height: "18px",
        borderRadius: "9px",
        boxSizing: "border-box",
        backgroundColor: colors.semantic.success,
        border: `3.5px solid ${colors.neutral.onDark}`,
        boxShadow: "0 1px 3px rgba(15, 23, 41, 0.35)",
        pointerEvents: "none",
      });
      walkerRef.current = new gl.Marker({ element: el, anchor: "center" })
        .setLngLat([fix.longitude, fix.latitude])
        .addTo(map);
    } else {
      walkerRef.current.setLngLat([fix.longitude, fix.latitude]);
    }
  }, [ready, fix]);

  return (
    <div
      ref={containerRef}
      style={{
        height: 260,
        width: "100%",
        borderRadius: radius.card,
        overflow: "hidden",
      }}
    />
  );
}