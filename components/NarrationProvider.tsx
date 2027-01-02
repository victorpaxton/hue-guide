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
import { useAccount } from "@/store/accountStore";
import { useAppStore } from "@/store/appStore";
import { record } from "@/store/learning";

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
  finished: boolean;
  playStop: (stopId: string, restart?: boolean) => void;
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
  const id = useAccount((state) => state.member?.id);
  return <Player key={id ?? "signed-out"}>{children}</Player>;
}

function Player({ children }: { children: ReactNode }) {
  const lang = useAppStore((state) => state.lang);
  const playback = useRef<{ id: string; story: string; start: number } | undefined>(undefined);

  const [activeStopId, setActiveStopId] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const autoPlay = useRef(false);

  const stop = activeStopId ? getStop(activeStopId) : undefined;
  // The lock screen names the destination as the "artist", so it has to be
  // looked up from the stop rather than assumed to be the app's only route.
  const routeOfStop = activeStopId ? getRouteOfStop(activeStopId) : undefined;
  const recording = stop ? (getStopAudio(stop.id, lang) ?? null) : null;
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
  // Feature-detected because expo-audio's types have run ahead of the runtime
  // before: `setActiveForLockScreen` was declared on the native player while
  // being undefined in the client actually running, and calling it crashes the
  // whole tree from a passive effect. The guard costs nothing and survives that
  // drift happening again. Lock-screen controls only do anything in a dev build
  // regardless — background playback needs `enableBackgroundPlayback`, a config
  // plugin requiring a native rebuild.
  useEffect(() => {
    if (!recording || !stop) return;
    if (typeof player.setActiveForLockScreen !== "function") return;

    player.setActiveForLockScreen(true, {
      title: t(stop.name, lang),
      artist: routeOfStop ? t(routeOfStop.name, lang) : "",
    });
  }, [player, recording, stop, routeOfStop, lang]);

  // The status hook can still hold the previous player's last event when
  // changing stops. Never transfer its progress or completion to the next one.
  const current = status.id === player.id;
  const duration = current ? (status.duration ?? 0) : 0;
  const position = status.currentTime ?? 0;
  const progress = source === "recording" ? (duration > 0 ? position / duration : 0) : speech.progress;

  const playing = source === "recording" ? current && status.playing : speech.speaking;
  const finished = source === "recording" ? current && status.didJustFinish : speech.progress === 1;

  useEffect(() => {
    const run = playback.current;
    if (run && run.story === activeStopId && progress >= LISTENED_THRESHOLD) {
      playback.current = undefined;
      record({
        kind: "listen",
        story: run.story,
        id: run.id,
        progress: Math.min(progress, 1),
        elapsed: (Date.now() - run.start) / 1000,
      });
    }
  }, [activeStopId, progress]);

  // The story has been heard to start, so the gap is over. Progress counts as
  // well as `playing`: a story paused a second after it began has plainly
  // started, and waiting on `playing` alone would leave the flag set.
  //
  // Adjusted during render rather than in an effect. React re-runs this
  // component immediately with the new value and never commits the stale one,
  // so there is no extra frame — where an effect would have painted once with
  // `starting` wrong and then again to correct it.
  if (starting && (playing || progress > 0)) setStarting(false);

  const playStop = useCallback(
    (stopId: string, restart = false) => {
      const member = useAccount.getState().member;
      if (member && member.expires <= Date.now()) return;
      if (activeStopId !== stopId || restart || !playback.current) {
        const id = crypto.randomUUID();
        const heard = useAppStore.getState().listenedStopIds.includes(stopId);
        playback.current = heard ? undefined : { id, story: stopId, start: Date.now() };
        record({ kind: heard ? "open" : "start", id, story: stopId });
      }
      setStarting(true);

      // Already loaded, so the source effect will not re-run — resume directly.
      if (activeStopId === stopId) {
        if (recording) {
          if (restart) void player.seekTo(0);
          player.play();
        } else if (stop) {
          if (restart) speech.stop();
          speech.play(t(stop.story, lang), lang);
        }
        return;
      }

      // Whatever is talking now belongs to the stop we are leaving.
      speech.stop();
      player.pause();

      autoPlay.current = true;
      setActiveStopId(stopId);
    },
    [activeStopId, recording, player, speech, stop, lang],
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
    [activeStopId, playing, recording, player, speech, playStop],
  );

  const value = useMemo<Narration>(
    () => ({ activeStopId, source, playing, starting, progress, finished, playStop, toggle }),
    [activeStopId, source, playing, starting, progress, finished, playStop, toggle],
  );

  return <NarrationContext.Provider value={value}>{children}</NarrationContext.Provider>;
}

export function useNarration(): Narration {
  const narration = useContext(NarrationContext);
  if (!narration) throw new Error("useNarration must be used inside NarrationProvider");
  return narration;
}
