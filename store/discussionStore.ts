import { create } from "zustand";

import {
  generateDiscussion,
  replyInDiscussion,
  type Discussion,
  type DiscussionTurn,
} from "@/lib/discussion";
import type { Lang, Stop } from "@/types/heritage";

/**
 * One generated discussion per stop, per language, for as long as the app runs.
 *
 * **Cached, and that is not only about cost.** A discussion regenerated on
 * every open would quietly say something different each time, so a student who
 * quoted it in class would find it gone when they looked again. It has to be
 * the same conversation they read the first time.
 *
 * Keyed by language as well as stop because the two are separately generated
 * texts, not translations of one another — switching language mid-walk should
 * not show a Vietnamese thread under English chrome.
 *
 * **Not persisted**, like `assistantStore` and unlike `appStore`. Persisting
 * would freeze a model's output into the visitor's storage indefinitely, and
 * this text sits beside cited heritage prose — a stale, unreviewable copy of it
 * living on disk for months is the wrong default. It is cheap to regenerate.
 */

export type DiscussionPhase = "idle" | "loading" | "ready" | "failed";

export interface DiscussionEntry {
  phase: DiscussionPhase;
  discussion?: Discussion;
  error?: "no-key" | "unreachable";
  /** A question from the reader is in flight. */
  asking?: boolean;
  /**
   * How many turns the classmates opened with, before anyone joined in.
   *
   * The screen puts the "worth remembering" card after these and lets the
   * reader's exchange continue below it, so a question asked later does not
   * push the summary away from the conversation it summarises.
   */
  openingCount?: number;
  /**
   * True only for the request that produced it, false once it has been read.
   *
   * The screen reveals turns one at a time the first time, so the conversation
   * arrives the way one happens. Coming back to a discussion already read and
   * watching it type itself out again would be theatre, and slow — so the
   * screen clears this the moment it has played, and later visits render whole.
   */
  fresh: boolean;
}

interface DiscussionState {
  byKey: Record<string, DiscussionEntry>;
  load: (stop: Stop, lang: Lang) => Promise<void>;
  ask: (stop: Stop, lang: Lang, question: string) => Promise<void>;
  markPlayed: (stopId: string, lang: Lang) => void;
  clear: () => void;
}

export const keyFor = (stopId: string, lang: Lang) => `${stopId}:${lang}`;

export const useDiscussionStore = create<DiscussionState>((set, get) => ({
  byKey: {},

  load: async (stop, lang) => {
    const key = keyFor(stop.id, lang);
    const current = get().byKey[key];

    // Already here, or already on its way. A second mount must not fire a
    // second request — on a free tier that is the difference between a class
    // of forty working and rate-limiting itself.
    if (current?.phase === "loading" || current?.phase === "ready") return;

    set((state) => ({
      byKey: { ...state.byKey, [key]: { phase: "loading", fresh: true } },
    }));

    const result = await generateDiscussion(stop, lang);

    set((state) => ({
      byKey: {
        ...state.byKey,
        [key]: result.ok
          ? {
              phase: "ready",
              discussion: result.discussion,
              openingCount: result.discussion.turns.length,
              fresh: true,
            }
          : { phase: "failed", error: result.reason, fresh: false },
      },
    }));
  },

  /**
   * The reader says something and the classmates answer.
   *
   * Their turn is appended before the request goes out, so it appears the
   * instant they send it rather than after a round trip. A failed reply leaves
   * it standing — what they said is still part of the conversation, and
   * deleting it would be stranger than an answer that never came.
   */
  ask: async (stop, lang, question) => {
    const key = keyFor(stop.id, lang);
    const entry = get().byKey[key];
    if (!entry?.discussion || entry.asking) return;

    const mine: DiscussionTurn = { speaker: "you", text: question };
    const withMine = [...entry.discussion.turns, mine];

    set((state) => ({
      byKey: {
        ...state.byKey,
        [key]: { ...entry, asking: true, discussion: { ...entry.discussion!, turns: withMine } },
      },
    }));

    const result = await replyInDiscussion(stop, lang, entry.discussion.turns, question);

    set((state) => {
      const latest = state.byKey[key];
      if (!latest?.discussion) return state;
      return {
        byKey: {
          ...state.byKey,
          [key]: {
            ...latest,
            asking: false,
            error: result.ok ? undefined : result.reason,
            discussion: {
              ...latest.discussion,
              turns: result.ok ? [...latest.discussion.turns, ...result.turns] : latest.discussion.turns,
            },
          },
        },
      };
    });
  },

  markPlayed: (stopId, lang) =>
    set((state) => {
      const key = keyFor(stopId, lang);
      const entry = state.byKey[key];
      if (!entry?.fresh) return state;
      return { byKey: { ...state.byKey, [key]: { ...entry, fresh: false } } };
    }),

  clear: () => set({ byKey: {} }),
}));
