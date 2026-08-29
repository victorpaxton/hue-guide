import { create } from "zustand";

import {
  deleteRoute,
  downloadRoute,
  downloadedBytes,
  hydrate,
  isDownloaded,
  remoteConfigured,
} from "@/lib/assets/cache";
import type { DownloadState } from "@/lib/assets/types";

interface AssetState {
  /** False until the on-disk index has been read. Screens wait for it. */
  hydrated: boolean;
  /**
   * Bumped on every change to what is downloaded.
   *
   * `getStopPhoto` and friends are synchronous reads of a module-level index —
   * they must be, because they are called during render — so nothing about them
   * is reactive. A screen that displays media subscribes to this counter so it
   * re-renders when a download lands and the previews are replaced by the real
   * files. Without it the visitor would have to leave and re-enter the screen.
   */
  revision: number;
  byRoute: Record<string, DownloadState>;
  hydrateAll: (routeIds: string[]) => void;
  download: (routeId: string) => Promise<void>;
  remove: (routeId: string) => void;
}

const absent: DownloadState = { phase: "absent", progress: 0, bytes: 0 };

function stateFor(routeId: string): DownloadState {
  return isDownloaded(routeId)
    ? { phase: "ready", progress: 1, bytes: downloadedBytes(routeId) }
    : absent;
}

export const useAssetStore = create<AssetState>((set, get) => ({
  hydrated: false,
  revision: 0,
  byRoute: {},

  hydrateAll: (routeIds) => {
    hydrate(routeIds);
    set({
      hydrated: true,
      revision: get().revision + 1,
      byRoute: Object.fromEntries(routeIds.map((id) => [id, stateFor(id)])),
    });
  },

  download: async (routeId) => {
    if (!remoteConfigured()) {
      set((s) => ({
        byRoute: {
          ...s.byRoute,
          [routeId]: { phase: "failed", progress: 0, bytes: 0, error: "no-base-url" },
        },
      }));
      return;
    }

    set((s) => ({
      byRoute: { ...s.byRoute, [routeId]: { phase: "downloading", progress: 0, bytes: 0 } },
    }));

    try {
      await downloadRoute(routeId, (progress) =>
        set((s) => ({
          byRoute: { ...s.byRoute, [routeId]: { phase: "downloading", progress, bytes: 0 } },
        }))
      );
      set((s) => ({
        revision: s.revision + 1,
        byRoute: { ...s.byRoute, [routeId]: stateFor(routeId) },
      }));
    } catch (error) {
      set((s) => ({
        byRoute: {
          ...s.byRoute,
          [routeId]: {
            phase: "failed",
            progress: 0,
            bytes: 0,
            error: error instanceof Error ? error.message : String(error),
          },
        },
      }));
    }
  },

  remove: (routeId) => {
    deleteRoute(routeId);
    set((s) => ({
      revision: s.revision + 1,
      byRoute: { ...s.byRoute, [routeId]: absent },
    }));
  },
}));
