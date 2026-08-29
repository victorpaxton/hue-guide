import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { getStopAudio } from "@/constants/images";
import { useSpeechNarration } from "@/hooks/useSpeechNarration";
import { getRouteOfStop, getStop, t } from "@/lib/content";
import { useAppStore } from "@/store/appStore";

/** Fraction of the story that counts as "listened" and unlocks the story check. */
const LISTENED_THRESHOLD = 0.9;

/**
 * Where the voice comes from. A recorded reading wins whenever one exists;
 * text-to-speech covers every stop that has no tape yet, so the arrive -> listen
 * -> check loop is never dead.
 */
export type NarrationSource = "recording" | "speech";

interface Narration {
  activeStopId: string | null;
  source: NarrationSource;
  playing: boolean;
  /**
   * A story has been asked for but has not been heard to make a sound yet.
   *
   * Playback is never true on the render that starts it: a recording has to
   * reach the player and load, and speech has to reach the first utterance.
   * Callers that need "is the visitor listening, or about to be" have to test
   * both, or they will act in the gap.
   */
  starting: boolean;
  progress: number;
  playStop: (stopId: string) => void;
  toggle: (stopId: string) => void;
}

const NarrationContext = createContext<Narration | null>(null);

/**
 * One narrator for the whole app.
 *
 * Narration has to outlive any single screen: arriving at a stop should start
 * the story whether the app is showing that stop, showing the route list, or
 * sitting in a pocket with the screen off.
 */
export function NarrationProvider({ children }: { children: ReactNode }) {
  const lang = useAppStore((state) => state.lang);
  const markListened = useAppStore((state) => state.markListened);

  const [activeStopId, setActiveStopId] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const autoPlay = useRef(false);

  const stop = activeStopId ? getStop(activeStopId) : undefined;
  // The lock screen names the destination as the "artist", so it has to be
  // looked up from the stop rather than assumed to be the app's only route.
  const routeOfStop = activeStopId ? getRouteOfStop(activeStopId) : undefined;
  const recording = stop ? getStopAudio(stop.id, lang) ?? null : null;
  const source: NarrationSource = recording ? "recording" : "speech";

  const player = useAudioPlayer(recording);
  const status = useAudioPlayerStatus(player);
  const speech = useSpeechNarration();

  // Without background playback the narration dies the moment the screen
  // locks, which is the entire point of the app.
  useEffect(() => {
    setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: "doNotMix",
    });
  }, []);

  // The source only reaches the player on the render after activeStopId
  // changes, so playback is deferred to here rather than fired inside playStop.
  useEffect(() => {
    if (!stop || !autoPlay.current) return;
    autoPlay.current = false;

    if (recording) player.play();
    else speech.play(t(stop.story, lang), lang);
  }, [stop, recording, player, speech, lang]);

  // Not cosmetic: on Android, playback is killed after roughly three minutes
  // without an active lock-screen session, which is shorter than most stories.
  //
  // Feature-detected because expo-audio's types are ahead of the runtime Expo
  // Go ships: `setActiveForLockScreen` is declared on the native player at the
  // exact version SDK 54 pins, but is undefined there, and calling it crashes
  // the whole tree from a passive effect. Nothing is lost by skipping it in
  // Expo Go — background playback needs `enableBackgroundPlayback`, a config
  // plugin requiring a native rebuild, so lock-screen controls only do anything
  // in a dev build, where the method exists.
  useEffect(() => {
    if (!recording || !stop) return;
    if (typeof player.setActiveForLockScreen !== "function") return;

    player.setActiveForLockScreen(true, {
      title: t(stop.name, lang),
      artist: routeOfStop ? t(routeOfStop.name, lang) : "",
    });
  }, [player, recording, stop, routeOfStop, lang]);

  const duration = status.duration ?? 0;
  const position = status.currentTime ?? 0;
  const progress =
    source === "recording" ? (duration > 0 ? position / duration : 0) : speech.progress;

  const playing = source === "recording" ? (status.playing ?? false) : speech.speaking;

  useEffect(() => {
    if (activeStopId && progress >= LISTENED_THRESHOLD) markListened(activeStopId);
  }, [activeStopId, progress, markListened]);

  // The story has been heard to start, so the gap is over. Progress counts as
  // well as `playing`: a story paused a second after it began has plainly
  // started, and waiting on `playing` alone would leave the flag set.
  useEffect(() => {
    if (starting && (playing || progress > 0)) setStarting(false);
  }, [starting, playing, progress]);

  const playStop = useCallback(
    (stopId: string) => {
      setStarting(true);

      // Already loaded, so the source effect will not re-run — resume directly.
      if (activeStopId === stopId) {
        if (recording) player.play();
        else if (stop) speech.play(t(stop.story, lang), lang);
        return;
      }

      // Whatever is talking now belongs to the stop we are leaving.
      speech.stop();
      player.pause();

      autoPlay.current = true;
      setActiveStopId(stopId);
    },
    [activeStopId, recording, player, speech, stop, lang]
  );

  const toggle = useCallback(
    (stopId: string) => {
      if (activeStopId === stopId && playing) {
        // Pausing is the visitor saying they are done listening for now, so it
        // has to clear the start gap too — otherwise a pause during the gap
        // would leave the flag set with nothing left to turn it off.
        setStarting(false);
        if (recording) player.pause();
        else speech.pause();
        return;
      }
      playStop(stopId);
    },
    [activeStopId, playing, recording, player, speech, playStop]
  );

  const value = useMemo<Narration>(
    () => ({ activeStopId, source, playing, starting, progress, playStop, toggle }),
    [activeStopId, source, playing, starting, progress, playStop, toggle]
  );

  return <NarrationContext.Provider value={value}>{children}</NarrationContext.Provider>;
}

export function useNarration(): Narration {
  const narration = useContext(NarrationContext);
  if (!narration) throw new Error("useNarration must be used inside NarrationProvider");
  return narration;
}
