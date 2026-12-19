import * as Speech from "expo-speech";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { Lang } from "@/types/heritage";

const LOCALE: Record<Lang, string> = { vi: "vi-VN", en: "en-US" };

/** A touch under normal. Vietnamese voices clip tone marks at full speed. */
const RATE = 0.95;

/**
 * Split narration into sentences.
 *
 * Speaking a whole story as one utterance would work, but `Speech.pause()` does
 * not exist on Android and an utterance reports no position. Feeding sentences
 * one at a time makes the cursor ours: pause and resume behave the same on both
 * platforms, and progress is a real fraction rather than a guess.
 */
function toSentences(text: string): string[] {
  const matches = text.match(/[^.!?…]+[.!?…]*/g) ?? [];
  return matches.map((sentence) => sentence.trim()).filter(Boolean);
}

export interface SpeechNarration {
  speaking: boolean;
  /** 0-1, counted in sentences. */
  progress: number;
  /** Starts `text`, or resumes it if it is already the loaded story. */
  play: (text: string, lang: Lang) => void;
  pause: () => void;
  stop: () => void;
}

export function useSpeechNarration(): SpeechNarration {
  const [speaking, setSpeaking] = useState(false);
  const [progress, setProgress] = useState(0);

  const sentences = useRef<string[]>([]);
  const loaded = useRef<string | null>(null);
  const cursor = useRef(0);
  const locale = useRef(LOCALE.vi);

  // Bumped whenever playback is cut short. Callbacks from an utterance that has
  // been superseded carry a stale token and are ignored — without this, a
  // stopped queue keeps advancing itself in the background.
  const generation = useRef(0);

  const speakFrom = useCallback((index: number) => {
    const token = generation.current;
    const sentence = sentences.current[index];

    if (!sentence) {
      cursor.current = 0;
      setSpeaking(false);
      setProgress(1);
      return;
    }

    cursor.current = index;
    setSpeaking(true);
    setProgress(index / sentences.current.length);

    Speech.speak(sentence, {
      language: locale.current,
      rate: RATE,
      onDone: () => {
        if (token === generation.current) speakFrom(index + 1);
      },
      onError: () => {
        if (token === generation.current) setSpeaking(false);
      },
    });
  }, []);

  const stop = useCallback(() => {
    generation.current += 1;
    Speech.stop();
    loaded.current = null;
    cursor.current = 0;
    setSpeaking(false);
    setProgress(0);
  }, []);

  const pause = useCallback(() => {
    generation.current += 1;
    Speech.stop();
    setSpeaking(false);
  }, []);

  const play = useCallback(
    (text: string, lang: Lang) => {
      generation.current += 1;
      Speech.stop();
      locale.current = LOCALE[lang];

      // A new story starts at the top; the loaded one picks up where it paused.
      if (loaded.current !== text) {
        loaded.current = text;
        sentences.current = toSentences(text);
        cursor.current = 0;
      }

      speakFrom(cursor.current);
    },
    [speakFrom]
  );

  // Leaving the app talking to an empty room is worse than losing the position.
  useEffect(() => () => void Speech.stop(), []);

  return useMemo(
    () => ({ speaking, progress, play, pause, stop }),
    [speaking, progress, play, pause, stop]
  );
}
