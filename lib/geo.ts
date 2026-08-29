import type { Coords } from "@/types/heritage";

const EARTH_RADIUS_M = 6_371_000;

const toRad = (deg: number) => (deg * Math.PI) / 180;

/** Great-circle distance in metres. Accurate well beyond what GPS gives us. */
export function distanceM(a: Coords, b: Coords): number {
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);

  const h =
    Math.sin(dLat / 2) ** 2 + Math.sin(dLon / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);

  return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(h));
}

/** Linear interpolation between two points. Fine over the ~100m legs of this route. */
export function lerpCoords(a: Coords, b: Coords, ratio: number): Coords {
  return {
    latitude: a.latitude + (b.latitude - a.latitude) * ratio,
    longitude: a.longitude + (b.longitude - a.longitude) * ratio,
  };
}

export function formatDistance(metres: number): string {
  return metres < 1000 ? `${Math.round(metres)} m` : `${(metres / 1000).toFixed(1)} km`;
}

/** `[west, south, east, north]` — the order MapLibre's camera takes. */
export type Bounds = [west: number, south: number, east: number, north: number];

/** Smallest span the map will open at, in degrees — roughly 110 m of latitude. */
const MIN_SPAN = 0.001;

/**
 * Bounds that frame every point with room to spare.
 *
 * Đại Nội is about 600 m across, so bounds fitted exactly to the stops would
 * put the outermost markers hard against the edges; `padding` is the fraction
 * of the span added back as margin. A single-stop route has no span at all,
 * which is what `MIN_SPAN` is for — without it the camera is asked to fit a
 * point and zooms to its maximum.
 */
export function boundsFor(points: Coords[], padding = 0.35): Bounds {
  const latitudes = points.map((point) => point.latitude);
  const longitudes = points.map((point) => point.longitude);

  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  const minLon = Math.min(...longitudes);
  const maxLon = Math.max(...longitudes);

  const latSpan = Math.max((maxLat - minLat) * (1 + padding), MIN_SPAN);
  const lonSpan = Math.max((maxLon - minLon) * (1 + padding), MIN_SPAN);

  const centreLat = (minLat + maxLat) / 2;
  const centreLon = (minLon + maxLon) / 2;

  return [
    centreLon - lonSpan / 2,
    centreLat - latSpan / 2,
    centreLon + lonSpan / 2,
    centreLat + latSpan / 2,
  ];
}

/**
 * A trigger radius as a GeoJSON ring, in `[lng, lat]` order.
 *
 * MapLibre has no circle-in-metres primitive: a `circle` layer's radius is in
 * screen pixels, so it would grow and shrink against the ground as the visitor
 * zooms. These radii decide when a story starts, so they have to stay the size
 * they actually are — which means approximating each one as a polygon.
 */
export function circleRing(centre: Coords, radiusM: number, steps = 48): [number, number][] {
  const latSpan = ((radiusM / EARTH_RADIUS_M) * 180) / Math.PI;
  // Longitude degrees shrink towards the poles; at Huế's latitude the
  // correction is about 4%, which is visible on a 30 m circle.
  const lonSpan = latSpan / Math.cos(toRad(centre.latitude));

  const ring: [number, number][] = [];
  for (let step = 0; step < steps; step++) {
    const angle = (step / steps) * 2 * Math.PI;
    ring.push([
      centre.longitude + lonSpan * Math.cos(angle),
      centre.latitude + latSpan * Math.sin(angle),
    ]);
  }
  // GeoJSON requires the ring to close on its first point.
  ring.push(ring[0]);
  return ring;
}
