import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { LocationMode } from "@/lib/location/types";
import type { Passport } from "@/types/community";
import type { Lang } from "@/types/heritage";

interface AppState extends Passport {
  lang: Lang;
  locationMode: LocationMode;
  activeRouteId: string | null;
  syncing: boolean;
  syncError: boolean;
  setLang: (lang: Lang) => void;
  setLocationMode: (mode: LocationMode) => void;
  setActiveRoute: (routeId: string) => void;
}

export function canEarnStamp(listenedStopIds: string[], _mode: LocationMode, stopId: string): boolean {
  return listenedStopIds.includes(stopId);
}

export const emptyBook: Passport = {
  generation: "",
  nickname: "",
  avatarId: null,
  stamps: {},
  listenedStopIds: [],
  explored: [],
  visited: [],
  attempts: 0,
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      ...emptyBook,
      syncing: false,
      syncError: false,
      lang: "vi",
      locationMode: "sofa",
      activeRouteId: null,
      setLang: (lang) => set({ lang }),
      setLocationMode: (locationMode) => set({ locationMode }),
      setActiveRoute: (activeRouteId) => set({ activeRouteId }),
    }),
    {
      // Never load the pre-account cultural-storage data or persist a passport
      // under a shared key. Only the device language and selected map live here.
      name: "hue-preferences",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ lang, activeRouteId }) => ({ lang, activeRouteId }),
      merge: (saved, current) => {
        const prefs = saved as Partial<AppState> | undefined;
        return {
          ...current,
          lang: prefs?.lang === "en" ? "en" : "vi",
          activeRouteId: prefs?.activeRouteId ?? null,
        };
      },
    },
  ),
);
