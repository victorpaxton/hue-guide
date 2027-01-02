/**
 * Replay every route through the real arrival logic and check each stop
 * announces itself exactly once, in order.
 *
 * Run with `npm run simulate`. That script recompiles first on purpose: an
 * earlier version of this check imported a stale compiled copy of the code it
 * was validating, passed twice, and meant nothing both times. Compiling and
 * running must stay a single command so the build cannot drift from source.
 *
 * Imports here are relative rather than `@/`-aliased — unlike the app, this
 * runs in bare Node, which has no alias resolution. Everything it reaches is
 * the real module the app uses, not a copy.
 */
import assert from "node:assert/strict";

import { panoramaUrl, tourScene, tourCompleted } from "../lib/panorama";
import { tourFrame } from "../lib/tourCamera";
import { decideArrival } from "../lib/arrival";
import { distanceM, lerpCoords } from "../lib/geo";
import { routes } from "../data/routes";
import type { Coords, Route, Stop } from "../types/heritage";

// Only the current walk's narration can drive its immersive viewer.
const imperial = routes.find(route => route.id === "dai-noi-hue")!.stops;
const gate = imperial.find(stop => stop.id === "dai-noi-hue.ngo-mon")!;
const other = imperial.find(stop => stop !== gate)!;
assert.match(panoramaUrl(gate.id)!, /^https:\/\/www\.google\.com\/maps\/embed\?/);
assert.equal(tourScene(imperial, gate.id, true)?.url, panoramaUrl(gate.id));
assert.equal(tourScene(imperial, other.id, true)?.stop, other);
const views = imperial.map(stop => {
  const url = tourScene(imperial, stop.id, true)?.url;
  assert.ok(url?.startsWith("https://www.google.com/maps/embed?pb="), stop.id);
  return url;
});
assert.equal(new Set(views).size, imperial.length);
assert.equal(panoramaUrl("unknown.stop"), undefined);
const mappedViews = new Set<string>();
for (const route of routes) {
  const urls = route.stops.map(stop => panoramaUrl(stop.id)).filter(url => url !== undefined);
  const bundledCoverage: Record<string, number> = {
    "lang-khai-dinh": 3, "lang-gia-long": 3, "cung-an-dinh": 2, "duong-no": 2,
  };
  assert.equal(!!route.bundledOnly, route.id in bundledCoverage, route.id);
  if (route.bundledOnly) assert.equal(urls.length, bundledCoverage[route.id], route.id);
  else assert.ok(urls.length > 0, route.id);
  for (const stop of route.stops) {
    if (stop.id === "lang-gia-long.buu-thanh") {
      assert.deepEqual(tourScene(route.stops, stop.id, true), { stop, url: undefined });
    }
  }
  for (const url of urls) {
    assert.ok(url.startsWith("https://www.google.com/maps/embed?pb="));
    const panorama = url.match(/!1s([^!]+)/)?.[1];
    assert.ok(panorama && !mappedViews.has(panorama), url);
    mappedViews.add(panorama);
  }
}
assert.equal(tourScene(imperial, "food.tra-sen", true), undefined);
assert.equal(tourScene(imperial, gate.id, false), undefined);

// Guided mode waits for actual completion, never the stamp threshold or pause.
assert.equal(tourCompleted(gate.id, gate.id, false, false), false);
assert.equal(tourCompleted(gate.id, "other.route", true, false), false);
assert.equal(tourCompleted(gate.id, gate.id, true, true), false);
assert.equal(tourCompleted(gate.id, gate.id, true, false), true);

// Camera follows motion, not a compass. Missing or remote fixes frame the route.
const start = { latitude: 16.46, longitude: 107.58 };
const east = { ...start, longitude: 107.581 };
const path = [start, east];
const north = { ...east, latitude: 16.461 };
const midway = lerpCoords(east, north, 0.5);
assert.equal(tourFrame([...path, north], midway, null, null, false).bearing, 0);
const opening = tourFrame(path, null, null, null, false);
assert.equal(opening.bearing, 90);
assert.deepEqual(opening.center, [start.longitude, start.latitude]);
const moving = tourFrame(path, east, null, opening, false);
assert.equal(moving.bearing, 90);
assert.deepEqual(moving.center, [east.longitude, east.latitude]);
const jitter = tourFrame(path, { ...east, latitude: 16.460001 }, null, moving, false);
assert.deepEqual(jitter, moving);
const arrived = tourFrame(path, east, east, moving, true);
assert.equal(arrived.duration, 0);
assert.ok(arrived.pitch < moving.pitch);
assert.equal(tourFrame(path, start, null, moving, false).bearing, -90);
assert.deepEqual(tourFrame(path, { ...east, latitude: 20 }, null, null, false), opening);

/**
 * Walking order, exactly as the app computes it.
 *
 * The app reads stops through `getStops`, which sorts by `order`. This script
 * used to read `route.stops` raw, so a data file whose array happened to differ
 * from its `order` fields was simulated in one sequence and reported against
 * another. That surfaced as a bogus "out of order" failure rather than as the
 * discrepancy it actually was.
 */
function walkingOrder(route: Route): Stop[] {
  return [...route.stops].sort((a, b) => a.order - b.order);
}

/** Matches `SofaLocationProvider`, so this reproduces what sofa mode does. */
const SOFA_STEPS_PER_LEG = 12;

/** A stride roughly a person's pace, for a walk denser than sofa mode's. */
const FINE_STEP_M = 2;

interface Arrival {
  stopId: string;
  atIndex: number;
}

interface WalkResult {
  arrivals: Arrival[];
  /**
   * Arrivals at a stop that had already announced itself.
   *
   * Not failures. Đại Nội's route doubles back — the leg from Hiển Lâm Các to
   * Cung Diên Thọ passes three metres from Thế Miếu — and `route.tsx` ignores an
   * arrival at a stop already in `listenedStopIds`, so a visitor who heard the
   * story out gets silence. Worth printing all the same: a visitor who walked
   * away mid-story is *not* in that list, so for them the stop restarts and
   * interrupts whatever is playing.
   */
  reEntries: string[];
  /** Most stops simultaneously within their own trigger radius. */
  maxSimultaneous: number;
  points: number;
  /**
   * Fewest fixes between two consecutive arrivals — the headline number.
   *
   * Every story is cut off by the next arrival, so this is how little of a
   * story the visitor hears in the worst case. A gap of 1 means a second story
   * started on the very next fix, which is the overlap bug: count and order
   * both still look correct while the audio is unusable.
   */
  minGapFixes: number;
}

function buildTrack(waypoints: Coords[], stepsPerLeg: number): Coords[] {
  const track: Coords[] = [];
  for (let i = 0; i < waypoints.length - 1; i++) {
    for (let step = 0; step < stepsPerLeg; step++) {
      track.push(lerpCoords(waypoints[i], waypoints[i + 1], step / stepsPerLeg));
    }
  }
  if (waypoints.length > 0) track.push(waypoints[waypoints.length - 1]);
  return track;
}

/** A denser track: each leg subdivided to roughly `FINE_STEP_M` between fixes. */
function buildFineTrack(waypoints: Coords[]): Coords[] {
  const track: Coords[] = [];
  for (let i = 0; i < waypoints.length - 1; i++) {
    const legM = distanceM(waypoints[i], waypoints[i + 1]);
    const steps = Math.max(1, Math.round(legM / FINE_STEP_M));
    for (let step = 0; step < steps; step++) {
      track.push(lerpCoords(waypoints[i], waypoints[i + 1], step / steps));
    }
  }
  if (waypoints.length > 0) track.push(waypoints[waypoints.length - 1]);
  return track;
}

function walk(stops: Stop[], track: Coords[]): WalkResult {
  let insideIds: ReadonlySet<string> = new Set<string>();
  const arrivals: Arrival[] = [];
  const reEntries: string[] = [];
  const announced = new Set<string>();
  let maxSimultaneous = 0;

  track.forEach((point, atIndex) => {
    const proximities = stops
      .map((stop) => ({ stop, distanceM: distanceM(point, stop.coords) }))
      .sort((a, b) => a.distanceM - b.distanceM);

    const simultaneous = proximities.filter((p) => p.distanceM <= p.stop.triggerRadiusM).length;
    maxSimultaneous = Math.max(maxSimultaneous, simultaneous);

    const { arrived, nowInside } = decideArrival(proximities, insideIds);
    insideIds = nowInside;
    if (!arrived) return;

    // Mirrors the guard in `route.tsx`: a stop that has already told its story
    // stays quiet when the route passes it again.
    if (announced.has(arrived.id)) reEntries.push(arrived.id);
    else {
      announced.add(arrived.id);
      arrivals.push({ stopId: arrived.id, atIndex });
    }
  });

  let minGapFixes = Number.POSITIVE_INFINITY;
  for (let i = 1; i < arrivals.length; i++) {
    minGapFixes = Math.min(minGapFixes, arrivals[i].atIndex - arrivals[i - 1].atIndex);
  }

  return { arrivals, reEntries, maxSimultaneous, points: track.length, minGapFixes };
}

function report(route: Route, label: string, result: WalkResult): boolean {
  const counts = new Map<string, number>();
  for (const a of result.arrivals) counts.set(a.stopId, (counts.get(a.stopId) ?? 0) + 1);

  const ordered = walkingOrder(route);
  const missed = ordered.filter((s) => !counts.has(s.id));
  const repeated = ordered.filter((s) => (counts.get(s.id) ?? 0) > 1);
  const arrivedOrder = result.arrivals.map((a) => a.stopId);
  const expectedOrder = ordered.map((s) => s.id);
  const inOrder =
    arrivedOrder.length === expectedOrder.length &&
    arrivedOrder.every((id, i) => id === expectedOrder[i]);

  const ok = missed.length === 0 && repeated.length === 0 && inOrder;

  console.log(
    `  ${ok ? "PASS" : "FAIL"}  ${label.padEnd(16)} ` +
      `${result.arrivals.length}/${ordered.length} arrivals · ` +
      `${result.points} fixes · max ${result.maxSimultaneous} in range · ` +
      `closest two arrivals ${result.minGapFixes} fixes apart`
  );
  if (result.reEntries.length) {
    const counts = new Map<string, number>();
    for (const id of result.reEntries) counts.set(id, (counts.get(id) ?? 0) + 1);
    console.log(
      `        route doubles back past: ` +
        [...counts].map(([id, n]) => `${id.split(".")[1]} ×${n}`).join(", ")
    );
  }
  if (missed.length) console.log(`        never arrived: ${missed.map((s) => s.id).join(", ")}`);
  if (repeated.length) console.log(`        arrived twice: ${repeated.map((s) => s.id).join(", ")}`);
  if (!inOrder && !missed.length && !repeated.length) {
    console.log(`        out of order:  ${arrivedOrder.join(" -> ")}`);
  }
  return ok;
}

let allPassed = true;
for (const route of routes) {
  const stops = walkingOrder(route);
  console.log(`\n${route.id} — ${stops.length} stops`);
  const waypoints = stops.map((s) => s.coords);
  allPassed = report(route, "sofa track", walk(stops, buildTrack(waypoints, SOFA_STEPS_PER_LEG))) && allPassed;
  allPassed = report(route, "walking pace", walk(stops, buildFineTrack(waypoints))) && allPassed;
}

console.log(allPassed ? "\nAll routes pass.\n" : "\nFAILURES above.\n");
process.exit(allPassed ? 0 : 1);
