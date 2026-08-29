import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { deleteAllPassportPhotos } from "@/lib/photos";
import type { LocationMode } from "@/lib/location/types";
import type { Lang } from "@/types/heritage";

/** The only destination that existed when progress used bare stop ids. */
const LEGACY_ROUTE_ID = "dai-noi-hue";

export interface Stamp {
  earnedAt: string;
  /**
   * Filename of the passport photo inside the passport directory, if any.
   *
   * Deliberately not a URI: the documents directory sits under a container id
   * iOS regenerates on reinstall, so a stored absolute path is dead on the next
   * launch. `lib/photos.ts` rebuilds the URI from the filename at render.
   */
  photoFile?: string;
}

interface AppState {
  lang: Lang;
  locationMode: LocationMode;
  /** The destination currently being walked. Null until one is chosen. */
  activeRouteId: string | null;
  /** Stops whose narration has been played — the story check unlocks from here. */
  listenedStopIds: string[];
  /** Earned only by passing a stop's story check. Arriving earns nothing. */
  stamps: Record<string, Stamp>;
  /**
   * Stops whose story check was failed. There is no second attempt.
   *
   * Persisted rather than held on the check screen, because local state would
   * make the rule cosmetic: backing out and re-entering the check would hand
   * back an attempt that is supposed to be gone.
   */
  failedStopIds: string[];

  setLang: (lang: Lang) => void;
  setLocationMode: (mode: LocationMode) => void;
  setActiveRoute: (routeId: string) => void;
  markListened: (stopId: string) => void;
  earnStamp: (stopId: string) => void;
  setPhoto: (stopId: string, photoFile: string) => void;
  failCheck: (stopId: string) => void;
  resetProgress: () => void;
}

/**
 * Whether a stop's story check is open.
 *
 * The stamp is for attention, so the check stays shut until the story has
 * actually been heard. Sofa mode is already the "I am testing" switch, so it
 * doubles as the unlock — a full pass otherwise costs twenty minutes of
 * narration across eight stops.
 *
 * Distinct from "has heard the story", which is what the route list shows on a
 * card: in sofa mode every check is open, but nothing has been listened to yet.
 */
export function canEarnStamp(
  listenedStopIds: string[],
  locationMode: LocationMode,
  stopId: string
): boolean {
  return listenedStopIds.includes(stopId) || locationMode === "sofa";
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      lang: "vi",
      locationMode: "sofa",
      activeRouteId: null,
      listenedStopIds: [],
      stamps: {},
      failedStopIds: [],

      setLang: (lang) => set({ lang }),

      setLocationMode: (locationMode) => set({ locationMode }),

      setActiveRoute: (activeRouteId) => set({ activeRouteId }),

      markListened: (stopId) =>
        set((state) =>
          state.listenedStopIds.includes(stopId)
            ? state
            : { listenedStopIds: [...state.listenedStopIds, stopId] }
        ),

      earnStamp: (stopId) =>
        set((state) =>
          state.stamps[stopId]
            ? state
            : {
                stamps: {
                  ...state.stamps,
                  [stopId]: { earnedAt: new Date().toISOString() },
                },
              }
        ),

      setPhoto: (stopId, photoFile) =>
        set((state) => ({
          stamps: {
            ...state.stamps,
            [stopId]: {
              earnedAt: state.stamps[stopId]?.earnedAt ?? new Date().toISOString(),
              photoFile,
            },
          },
        })),

      failCheck: (stopId) =>
        set((state) =>
          state.failedStopIds.includes(stopId)
            ? state
            : { failedStopIds: [...state.failedStopIds, stopId] }
        ),

      resetProgress: () => {
        deleteAllPassportPhotos();
        set({ listenedStopIds: [], stamps: {}, failedStopIds: [] });
      },
    }),
    {
      name: "cultural-storage",
      storage: createJSONStorage(() => AsyncStorage),
      version: 5,

      /**
       * Version 0 stored bare stop ids (`ngo-mon`), from when the app knew one
       * destination. Stop ids are the keys progress is saved under, so adding
       * the route namespace would otherwise orphan every stamp and photo
       * already earned — they would simply stop being found.
       *
       * Version 1 stored `photoUri`, an absolute path into the *cache*
       * directory. Those files are purgeable and the path itself does not
       * survive a reinstall, which is why the passport grid rendered blank
       * tiles. There is nothing to salvage, so the field is dropped: the stamp
       * survives, the souvenir does not, and the tile falls back to the stop's
       * own photograph instead of a broken image.
       *
       * Version 3 predates the one-attempt story check. Nobody who upgrades has
       * failed a check yet, so an empty list is both correct and generous.
       *
       * Version 4 stored `predictions`, the answers to the pre-story guess.
       * That screen intercepted every arrival, so nothing ever auto-played into
       * a pocket; the guess is gone and its record with it. Deleted rather than
       * left behind, because a key no interface reads is one the next reader
       * has to work out the meaning of.
       */
      migrate: (persisted, version) => {
        const state = persisted as AppState;

        if (version < 4) state.failedStopIds = state.failedStopIds ?? [];
        if (version < 5) delete (state as { predictions?: unknown }).predictions;

        if (version < 2) {
          state.stamps = Object.fromEntries(
            Object.entries(state.stamps ?? {}).map(([stopId, stamp]) => [
              stopId,
              { earnedAt: (stamp as Stamp).earnedAt },
            ])
          );
        }
        if (version >= 1) return state;

        const namespaced = (stopId: string) =>
          stopId.includes(".") ? stopId : `${LEGACY_ROUTE_ID}.${stopId}`;

        return {
          ...state,
          listenedStopIds: (state.listenedStopIds ?? []).map(namespaced),
          stamps: Object.fromEntries(
            Object.entries(state.stamps ?? {}).map(([stopId, stamp]) => [
              namespaced(stopId),
              stamp,
            ])
          ),
        };
      },
    }
  )
);
