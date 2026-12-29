import type { Lang, GuideStory } from "../types/heritage";
import { requestGuide } from "./guideApi";

export type SpeakerId = "khoa" | "quan" | "vy";

export interface Speaker {
  id: SpeakerId;
  /** Vietnamese given names, untranslated: these are Vietnamese students. */
  name: string;
}

/**
 * The same three classmates at every stop, in a fixed order.
 *
 * Consistency is most of why a generated panel reads as a room rather than as
 * output: by the third stop the reader knows who is about to say what. The
 * names avoid every proper noun in the route data — no Minh (Minh Mạng, Minh
 * Lâu), no Hà (Hà Khê), no Linh (Linh Mụ), no Đức (Tự Đức, Hiển Đức) — because
 * a classmate sharing a name with a monument reads as a mistake.
 *
 * Overlapping a common noun is harmless by comparison: Khoa sits beside "y
 * khoa" and Quân beside "quân đội" in the route text, and nobody reads a
 * speaker label as the middle of a sentence.
 */
export const speakers: Record<SpeakerId, Speaker> = {
  khoa: {
    id: "khoa",
    name: "Khoa",
  },
  quan: {
    id: "quan",
    name: "Quân",
  },
  vy: {
    id: "vy",
    name: "Vy",
  },
};

/**
 * Who is talking. `"you"` is the reader, who can join in — their turns are kept
 * in the same list so the thread reads in order and travels back to the model
 * as context on the next question.
 */
export type Voice = SpeakerId | "you";

export interface DiscussionTurn {
  speaker: Voice;
  text: string;
}

export interface Discussion {
  turns: DiscussionTurn[];
}

export type DiscussionResult =
  | { ok: true; discussion: Discussion }
  | { ok: false; reason: "no-key" | "unreachable" };

export type ReplyResult =
  | { ok: true; turns: DiscussionTurn[] }
  | { ok: false; reason: "no-key" | "unreachable" };

export async function generateDiscussion(stop: GuideStory, lang: Lang): Promise<DiscussionResult> {
  return requestGuide({ action: "open", lang, stopId: stop.id });
}

export async function replyInDiscussion(
  stop: GuideStory,
  lang: Lang,
  turns: DiscussionTurn[],
  question: string
): Promise<ReplyResult> {
  return requestGuide({
    action: "reply", lang, stopId: stop.id, question,
    turns: turns.slice(-12).map(({ speaker, text }) => ({ speaker, text: text.slice(0, 800) })),
  });
}
