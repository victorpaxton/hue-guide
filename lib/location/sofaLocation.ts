import { lerpCoords } from "@/lib/geo";
import type { Coords } from "@/types/heritage";

import type { FixListener, LocationProvider } from "./types";

const TICK_MS = 700;
const STEPS_PER_LEG = 12;

/**
 * Interpolate the stop list into a walkable track.
 *
 * Each waypoint lands exactly on `index * STEPS_PER_LEG`, which is what lets
 * `seekToStop` drop the walker at a known point on the route.
 */
function buildTrack(waypoints: Coords[]): Coords[] {
  const track: Coords[] = [];
  for (let i = 0; i < waypoints.length - 1; i++) {
    for (let step = 0; step < STEPS_PER_LEG; step++) {
      track.push(lerpCoords(waypoints[i], waypoints[i + 1], step / STEPS_PER_LEG));
    }
  }
  if (waypoints.length > 0) track.push(waypoints[waypoints.length - 1]);
  return track;
}

/**
 * Replays a synthetic walk along the route so the whole proximity flow can be
 * exercised from a desk. Without this, every geofence tweak costs a trip to
 * Đại Nội — which is why it exists before the features that depend on it.
 */
export class SofaLocationProvider implements LocationProvider {
  readonly kind = "sofa" as const;
  private readonly track: Coords[];
  private onFix: FixListener | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private index = 0;

  /**
   * Whether the visitor wants the walk to run. Their intent, and nothing else.
   */
  private wants = false;

  /**
   * Whether something on screen is blocking it: a guess waiting to be answered,
   * or a story still being told.
   *
   * Deliberately separate from `wants`. When these were one flag, holding the
   * walk meant calling `pause()`, which is indistinguishable from the visitor
   * pressing pause — so releasing the hold had to guess whether the walk had
   * been stopped by the app or by the person, and any missed transition left it
   * stuck or running when it should not have been.
   */
  private held = false;

  constructor(waypoints: Coords[]) {
    this.track = buildTrack(waypoints);
  }

  /**
   * Note the walk does not begin here.
   *
   * Auto-running meant the route was over before the screen had been read: all
   * eight stops in under a minute, each arrival cutting off the story the last
   * one started. The visitor presses play, and then the arrivals happen while
   * they are watching.
   */
  async start(onFix: FixListener): Promise<boolean> {
    this.onFix = onFix;
    return true;
  }

  stop(): void {
    this.pause();
    this.onFix = null;
  }

  /** The visitor's intent, not whether the walker is currently moving. */
  get running(): boolean {
    return this.wants;
  }

  /** True when the walk is switched on but something on screen is blocking it. */
  get blocked(): boolean {
    return this.wants && this.held;
  }

  /** The only place the timer is started or stopped. */
  private sync(): void {
    const shouldRun = this.wants && !this.held;

    if (shouldRun && !this.timer) {
      this.timer = setInterval(() => {
        const point = this.track[this.index];
        // End of the route: hold position rather than teleporting back to the
        // start, so the last stop stays "arrived at".
        if (!point) {
          this.pause();
          return;
        }
        this.onFix?.({ ...point, accuracyM: 5 });
        this.index += 1;
      }, TICK_MS);
      return;
    }

    if (!shouldRun && this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  resume(): void {
    this.wants = true;
    this.sync();
  }

  pause(): void {
    this.wants = false;
    this.sync();
  }

  /**
   * Block or release the walk without touching what the visitor asked for.
   *
   * Safe to call with the same value repeatedly, which is what lets the caller
   * state the condition every render instead of detecting when it changed.
   */
  setHeld(held: boolean): void {
    if (this.held === held) return;
    this.held = held;
    this.sync();
  }

  restart(): void {
    this.index = 0;
    this.resume();
  }

  /**
   * Walk in to `stopIndex` from the stop before it.
   *
   * Landing on the waypoint itself would put the walker inside the trigger
   * radius immediately, and arrival only fires on an outside -> inside
   * crossing. Starting a leg back means the approach happens for real.
   */
  seekToStop(stopIndex: number): void {
    const from = Math.max(0, stopIndex - 1);
    this.index = Math.min(from * STEPS_PER_LEG, Math.max(0, this.track.length - 1));
    this.resume();
  }
}
