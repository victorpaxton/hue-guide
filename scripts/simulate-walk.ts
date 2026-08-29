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
import { decideArrival } from "../lib/arrival";
import { distanceM, lerpCoords } from "../lib/geo";
import { routes } from "../data/routes";
import type { Coords, Route, Stop } from "../types/heritage";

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
