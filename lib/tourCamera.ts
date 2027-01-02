import type { Coords } from "../types/heritage";
import { distanceM, lerpCoords } from "./geo";

export interface TourFrame {
  center: [number, number];
  bearing: number;
  pitch: number;
  zoom: number;
  duration: number;
  easing: "linear" | "ease";
  anchor: Coords;
}

function bearing(from: Coords, to: Coords) {
  const east = (to.longitude - from.longitude) * Math.cos(from.latitude * Math.PI / 180);
  return Math.atan2(east, to.latitude - from.latitude) * 180 / Math.PI;
}

// When switching views mid-walk there is no previous camera fix. Use the
// closest leg of the drawn route until actual movement supplies a bearing.
function routeBearing(path: Coords[], position: Coords) {
  let closest = Infinity;
  let direction = 0;
  const scale = Math.cos(position.latitude * Math.PI / 180);
  for (let i = 1; i < path.length; i++) {
    const from = path[i - 1];
    const to = path[i];
    const x = (to.longitude - from.longitude) * scale;
    const y = to.latitude - from.latitude;
    const lengthSquared = x * x + y * y;
    if (!lengthSquared) continue;
    const dot = (position.longitude - from.longitude) * scale * x
      + (position.latitude - from.latitude) * y;
    const ratio = Math.max(0, Math.min(1, dot / lengthSquared));
    const distance = distanceM(position, lerpCoords(from, to, ratio));
    if (distance <= closest) {
      direction = bearing(from, to);
      closest = distance;
    }
  }
  return direction;
}

/** Derive direction from travel, never from the orientation of the phone. */
export function tourFrame(
  path: Coords[], fix: Coords | null, story: Coords | null,
  previous: TourFrame | null, reducedMotion: boolean,
): TourFrame {
  const nearby = fix && path.some(point => distanceM(point, fix) < 1000);
  const position = nearby ? fix : path[0];
  // Keep the last meaningful fix separate from the camera target. A story
  // starts at the edge of its radius, before the walker reaches the seal.
  const delta = previous ? distanceM(previous.anchor, position) : 0;
  const steady = previous && delta < 3;
  const anchor = steady ? previous.anchor : position;
  const target = story ?? anchor;
  const direction = previous && nearby ? bearing(previous.anchor, anchor) : routeBearing(path, anchor);
  return {
    center: [target.longitude, target.latitude],
    anchor,
    bearing: steady ? previous.bearing : direction,
    pitch: story ? 46 : 56,
    zoom: story ? 17.8 : 17.3,
    easing: story || !previous ? "ease" : "linear",
    duration: reducedMotion ? 0 : story || !previous ? 900 : 700,
  };
}
