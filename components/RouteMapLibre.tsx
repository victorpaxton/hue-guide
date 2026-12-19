import {
    Camera,
    GeoJSONSource,
    Layer,
    Map,
    Marker,
} from "@maplibre/maplibre-react-native";
import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";

import type { RouteMapProps } from "@/components/RouteMap";
import { colors, fontFamily, radius } from "@/constants/theme";
import { t } from "@/lib/content";
import { boundsFor, circleRing } from "@/lib/geo";


/**
 * OpenStreetMap vector tiles, served by OpenFreeMap.
 *
 * No API key and no billing account, which is the whole reason this is not
 * Google: `react-native-maps` needs a `com.google.android.geo.API_KEY` in the
 * manifest, Expo Go quietly supplies its own, and a standalone build without
 * one takes the process down as soon as the map mounts.
 *
 * `positron` rather than the fuller `liberty` style: a full-colour basemap
 * competes with the indigo, and indigo is meant to be the only loud colour on
 * the screen. A pale ground also keeps the gold stamp pins legible.
 */
const BASEMAP = "https://tiles.openfreemap.org/styles/positron";

// Alpha variants of the indigo token. The palette is flat hex because every
// other surface is opaque; map geometry is the one place that has to show the
// ground through it.
const RADIUS_STROKE = "rgba(23, 107, 104, 0.38)";
const RADIUS_FILL = "rgba(23, 107, 104, 0.10)";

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
  stampedIds,
  onSelectStop,
}: RouteMapProps) {
  const bounds = useMemo(() => boundsFor(stops.map((stop) => stop.coords)), [stops]);

  const routeLine = useMemo<GeoJSON.Feature>(
    () => ({
      type: "Feature",
      properties: {},
      geometry: {
        type: "LineString",
        coordinates: stops.map((stop) => [stop.coords.longitude, stop.coords.latitude]),
      },
    }),
    [stops]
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
    [stops]
  );

  return (
    <View style={styles.frame}>
      <Map
        style={styles.map}
        mapStyle={BASEMAP}
        logo={false}
        compass={false}
        scaleBar={false}
        // OpenStreetMap's licence requires crediting it, so this one ornament
        // stays. It is the map's own control, not something to reimplement.
        attribution
        attributionPosition={{ bottom: 8, right: 8 }}
      >
        <Camera initialViewState={{ bounds }} />

        <GeoJSONSource id="stop-radii" data={radii}>
          <Layer id="stop-radii-fill" type="fill" style={{ fillColor: RADIUS_FILL }} />
          <Layer
            id="stop-radii-line"
            type="line"
            style={{ lineColor: RADIUS_STROKE, lineWidth: 1 }}
          />
        </GeoJSONSource>

        <GeoJSONSource id="route-line" data={routeLine}>
          <Layer
            id="route-line-stroke"
            type="line"
            style={{
              lineColor: colors.primary.indigo,
              lineWidth: 3,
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
              <View
                accessibilityLabel={`${stop.order} · ${t(stop.name, lang)}`}
                style={[
                  styles.pin,
                  isStamped && styles.pinStamped,
                  isNearest && !isStamped && styles.pinNearest,
                ]}
              >
                <Text style={[styles.pinLabel, (isStamped || isNearest) && styles.pinLabelOnDark]}>
                  {stop.order}
                </Text>
              </View>
            </Marker>
          );
        })}

        {fix && (
          <Marker lngLat={[fix.longitude, fix.latitude]} anchor="center">
            <View style={styles.walker} />
          </Marker>
        )}
      </Map>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    height: 260,
    borderRadius: radius.card,
    overflow: "hidden",
  },
  map: {
    flex: 1,
  },
  pin: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.neutral.card,
    borderWidth: 2,
    borderColor: colors.neutral.card,
    shadowColor: "#4A382C",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  pinStamped: {
    backgroundColor: colors.primary.gold,
  },
  pinNearest: {
    backgroundColor: colors.primary.indigo,
  },
  pinLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 12,
    color: colors.neutral.textSecondary,
  },
  pinLabelOnDark: {
    color: colors.neutral.onDark,
  },
  // Two rings so the position reads on a pale street and a dark park alike.
  walker: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.semantic.success,
    borderWidth: 3.5,
    borderColor: colors.neutral.onDark,
    shadowColor: "#4A382C",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.35,
    shadowRadius: 3,
    elevation: 5,
  },
});
