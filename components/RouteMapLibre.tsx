import { Camera, type CameraRef, GeoJSONSource, Layer, Map, Marker } from "@maplibre/maplibre-react-native";
import { useCallback, useMemo, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";

import { MapStopLabel, StopSeal, WalkerMarker } from "@/components/MapMarkers";

import type { RouteMapProps } from "@/components/RouteMap";
import { TourControls } from "@/components/TourControls";
import { heritageMap, tourBuildings } from "@/constants/heritageMap";
import { colors, radius } from "@/constants/theme";
import { useTourCamera } from "@/hooks/useTourCamera";
import type { TourFrame } from "@/lib/tourCamera";
import { t } from "@/lib/content";
import { boundsFor, circleRing } from "@/lib/geo";

/**
 * The walk, seen from above.
 *
 * Imported only by `RouteMap`, and only where MapLibre's native views exist —
 * see the note there on why this is a separate file at all.
 *
 * The position marker is driven by `fix` rather than the map's own user-location
 * layer, which reports real GPS and would therefore be wrong during a simulated
 * walk. Reading it from the same seam as everything else means the map behaves
 * identically whichever provider is driving.
 *
 * The trigger radii are drawn deliberately: they decide when a story starts,
 * they are the thing most likely to need adjusting on site, and they are
 * otherwise invisible.
 */
export function RouteMapLibre({
  stops,
  lang,
  fix,
  nearestStopId,
  playingStopId,
  stampedIds,
  onSelectStop,
}: RouteMapProps) {
  const focused = stops.find((stop) => stop.id === (playingStopId ?? nearestStopId));
  const bounds = useMemo(() => boundsFor(stops.map((stop) => stop.coords)), [stops]);

  const camera = useRef<CameraRef>(null);
  const [ready, setReady] = useState(false);
  const move = useCallback((frame: TourFrame | null, duration: number) => {
    if (frame) {
      const { center, pitch, bearing, zoom } = frame;
      camera.current?.easeTo({
        center, pitch, bearing, zoom, duration, easing: frame.easing,
      });
    } else {
      camera.current?.fitBounds(bounds, { bearing: 0, pitch: 0, duration, easing: "ease" });
    }
  }, [bounds]);
  const tour = useTourCamera(stops, fix, playingStopId, ready, move);

  const routeLine = useMemo<GeoJSON.Feature>(
    () => ({
      type: "Feature",
      properties: {},
      geometry: {
        type: "LineString",
        coordinates: stops.map((stop) => [stop.coords.longitude, stop.coords.latitude]),
      },
    }),
    [stops],
  );

  // One source for every radius rather than one per stop: a source is a native
  // view, and eight of them for eight circles is eight times the bridge traffic
  // on every re-render.
  const radii = useMemo<GeoJSON.FeatureCollection>(
    () => ({
      type: "FeatureCollection",
      features: stops.map((stop) => ({
        type: "Feature",
        properties: { id: stop.id },
        geometry: {
          type: "Polygon",
          coordinates: [circleRing(stop.coords, stop.triggerRadiusM)],
        },
      })),
    }),
    [stops],
  );

  return (
    <View style={styles.frame}>
      <Map
        style={styles.map}
        mapStyle={heritageMap}
        onDidFinishLoadingStyle={() => setReady(true)}
        onRegionWillChange={({ nativeEvent }) => {
          if (nativeEvent.userInteraction) tour.release();
        }}
        logo={false}
        compass={false}
        scaleBar={false}
        // OpenStreetMap's licence requires crediting it, so this one ornament
        // stays. It is the map's own control, not something to reimplement.
        attribution
        attributionPosition={{ bottom: 8, right: 8 }}
      >
        <Camera ref={camera} initialViewState={{ bounds }} />
        {tour.tilted && <Layer {...tourBuildings} beforeId="street-names" />}

        <GeoJSONSource id="stop-radii" data={radii}>
          <Layer id="stop-radii-fill" type="fill" style={{ fillColor: colors.map.radiusFill }} />
          <Layer
            id="stop-radii-line"
            type="line"
            style={{ lineColor: colors.map.radiusStroke, lineWidth: 1 }}
          />
        </GeoJSONSource>

        <GeoJSONSource id="route-line" data={routeLine}>
          <Layer
            id="route-line-halo"
            type="line"
            style={{
              lineColor: colors.neutral.card,
              lineWidth: 6,
              lineCap: "round",
              lineJoin: "round",
            }}
          />
          <Layer
            id="route-line-stroke"
            type="line"
            style={{
              lineColor: colors.primary.indigo,
              lineWidth: 3,
              lineDasharray: [3, 2],
              lineCap: "round",
              lineJoin: "round",
            }}
          />
        </GeoJSONSource>

        {stops.map((stop) => {
          const isStamped = stampedIds.includes(stop.id);
          const isNearest = stop.id === nearestStopId;

          return (
            <Marker
              key={stop.id}
              lngLat={[stop.coords.longitude, stop.coords.latitude]}
              anchor="center"
              // One tap opens the stop. The previous map put a callout bubble in
              // between, which cost a second tap to do the only thing a pin on
              // this map is for.
              onPress={() => onSelectStop(stop)}
            >
              <View accessibilityLabel={`${stop.order} · ${t(stop.name, lang)}`}>
                <StopSeal
                  order={stop.order}
                  stamped={isStamped}
                  nearby={isNearest}
                  playing={stop.id === playingStopId}
                />
              </View>
            </Marker>
          );
        })}

        {fix && (
          <Marker lngLat={[fix.longitude, fix.latitude]} anchor="center" pointerEvents="none">
            <WalkerMarker />
          </Marker>
        )}
      </Map>
      {ready && <TourControls lang={lang} tour={tour} />}
      {focused && <MapStopLabel name={t(focused.name, lang)} />}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    height: 330,
    borderRadius: radius.card,
    overflow: "hidden",
  },
  map: {
    flex: 1,
  },
});
