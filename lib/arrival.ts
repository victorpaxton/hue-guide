import type { Stop } from "@/types/heritage";

/**
 * Leaving a stop takes more than arriving did.
 *
 * A fix hovering on the boundary would otherwise cross it every few seconds and
 * restart the story each time. GPS under tree cover in Đại Nội drifts further
 * than this, so the gap is deliberately generous.
 */
export const EXIT_MULTIPLIER = 1.5;

export interface Proximity {
  stop: Stop;
  distanceM: number;
}

export interface ArrivalDecision {
  /** The stop that just arrived, or null on a fix that changed nothing. */
  arrived: Stop | null;
  /** The new inside set, to be carried into the next fix. */
  nowInside: Set<string>;
}

/**
 * Decide what a single position fix means: which stops the visitor is inside,
 * and whether one of them just became the active stop.
 *
 * **The nearest in-range stop is the only one that may arrive.** Several stops
 * in Đại Nội sit closer together than their trigger radii — Thế Miếu and Hiển
 * Lâm Các are about fifteen metres apart — so one fix routinely lands inside
 * two circles at once. Firing every newcomer would start two stories three
 * seconds apart and leave the farther one playing, which is backwards: the
 * closest stop is the one the visitor is standing at.
 *
 * Runner-ups are deliberately left *out* of `nowInside` rather than marked
 * visited. Marking them inside would consume their outside→inside transition
 * and silence them for good; left outside, each still gets its turn once it is
 * the closest thing in range.
 *
 * A stop already inside blocks arrivals behind it for the same reason — if the
 * visitor is still nearest to the story now playing, nothing farther away has
 * earned the right to interrupt it.
 *
 * `proximities` must be sorted nearest first; `insideIds` is the previous
 * fix's result. Pure, so `scripts/simulate-walk.ts` can replay a whole route
 * through the real decision rather than a reimplementation of it.
 */
export function decideArrival(
  proximities: readonly Proximity[],
  insideIds: ReadonlySet<string>
): ArrivalDecision {
  const nowInside = new Set<string>();
  let arrived: Stop | null = null;
  let seenInRange = false;

  for (const { stop, distanceM } of proximities) {
    const wasInside = insideIds.has(stop.id);
    const radius = wasInside ? stop.triggerRadiusM * EXIT_MULTIPLIER : stop.triggerRadiusM;

    if (distanceM > radius) continue;

    // Sorted nearest first, so the first stop in range is the nearest in range.
    // Radii differ per stop, which is why this is not simply `proximities[0]`.
    const isNearestInRange = !seenInRange;
    seenInRange = true;

    if (wasInside) {
      nowInside.add(stop.id);
      continue;
    }

    if (isNearestInRange) {
      arrived = stop;
      nowInside.add(stop.id);
    }
  }

  return { arrived, nowInside };
}
