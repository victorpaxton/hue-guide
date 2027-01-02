import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "react-native-reanimated";

import { tourFrame, type TourFrame } from "@/lib/tourCamera";
import type { Coords, Stop } from "@/types/heritage";

type Mode = "overview" | "follow" | "explore";

export function useTourCamera(
  stops: Stop[],
  fix: Coords | null,
  playingStopId: string | undefined,
  ready: boolean,
  move: (frame: TourFrame | null, duration: number) => void,
  followInitially = false,
) {
  const [mode, setMode] = useState<Mode>(followInitially ? "follow" : "overview");
  const reduced = useReducedMotion();
  const previous = useRef<TourFrame | null>(null);
  const release = useCallback(() => {
    setMode(current => current === "follow" ? "explore" : current);
  }, []);

  useEffect(() => {
    if (!ready || !stops.length || mode === "explore") return;
    if (mode === "overview") {
      if (previous.current) move(null, reduced ? 0 : 800);
      previous.current = null;
      return;
    }
    const story = stops.find(stop => stop.id === playingStopId);
    const last = previous.current;
    const frame = tourFrame(stops.map(stop => stop.coords), fix, story?.coords ?? null, last, reduced);
    previous.current = frame;
    // Repeated fixes should not fight the settled camera during narration.
    if (last && last.center[0] === frame.center[0] && last.center[1] === frame.center[1]
        && last.pitch === frame.pitch && last.bearing === frame.bearing) return;
    move(frame, frame.duration);
  }, [fix, mode, move, playingStopId, ready, reduced, stops]);

  return {
    tilted: mode !== "overview",
    exploring: mode === "explore",
    release,
    toggle: () => setMode(mode === "overview" ? "follow" : "overview"),
    recenter: () => {
      previous.current = null;
      setMode("follow");
    },
  };
}
