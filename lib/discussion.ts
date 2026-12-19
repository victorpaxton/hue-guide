import type { Lang, Stop } from "@/types/heritage";

import { hasApiKey } from "@/lib/assistant";
import { references } from "@/data/references";
import { getRouteOfStop, t } from "@/lib/content";

/**
 * A short study discussion between three classmates about one stop.
 *
 * **Grounded, unlike `lib/assistant.ts`.** That deliberate difference is the
 * whole safety model here. The assistant is a companion that answers anything
 * and is labelled as a machine talking; this text sits on the stop screen
 * directly beneath cited heritage prose and will be read as part of it. So the
 * stop's own story, facts and sources travel with the request, and the prompt
 * forbids any claim that does not come from them.
 *
 * What it adds over the story already printed above it is the one thing
 * narration structurally cannot do: **comparison across stops.** Stories play
 * independently and in any order, so no recording can say "remember the other
 * tomb" and be sure the visitor has heard it. A panel the reader chose to open
 * can, which is why every stop's facts travel too, not just this one's.
 *
 * Generated live rather than authored into `data/routes/`, which is a product
 * decision rather than an oversight: the discussion can then answer a class
 * that turns up with its own questions, and pre-baking it would freeze that.
 * The cost is that it needs a network, so it degrades to nothing rather than to
 * stale text — see `store/discussionStore.ts`.
 */

const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";

/** Matches `lib/assistant.ts` — same key, same free-tier behaviour. */
const DEFAULT_MODEL = "gemini-3.5-flash-lite";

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

interface ChatCompletion {
  choices?: { message?: { content?: string | null } }[];
}

function apiKey(): string | undefined {
  // Literal member expression, or Expo's build-time inlining misses it. See the
  // same note in `lib/assistant.ts`.
  return process.env.EXPO_PUBLIC_GEMINI_API_KEY || undefined;
}

export { hasApiKey };

/**
 * How much fetched source text one request may carry.
 *
 * The articles behind a stop run to several thousand words and most of it is
 * about somewhere else on the same route, so sending them whole would be slow,
 * expensive, and mostly noise. `referenceFor` spends this budget on the
 * paragraphs that actually mention this stop.
 */
const REFERENCE_BUDGET = 2800;

/** Words worth matching on: short ones match everything and mean nothing. */
const MIN_TERM = 4;

/** Below this a line is a menu item or a heading, not prose. */
const MIN_PARAGRAPH = 80;

/**
 * The paragraphs of this stop's own sources that are actually about this stop.
 *
 * Scored by how much of the stop's own vocabulary — its name, its fact labels
 * and values — a paragraph contains. That is crude and it is enough, because
 * the two things being separated are very far apart: prose about Bi đình
 * mentions the stele, the year and the weight, while a scraped navigation bar
 * mentions none of them and scores zero.
 */
function referenceFor(stop: Stop, lang: Lang): string {
  const terms = new Set<string>();
  const add = (value: string) => {
    for (const word of value.split(/[^\p{L}\p{N}]+/u)) {
      if (word.length >= MIN_TERM) terms.add(word.toLowerCase());
    }
  };

  add(t(stop.name, lang));
  for (const fact of stop.facts) {
    add(t(fact.label, lang));
    add(t(fact.value, lang));
  }

  const scored: { score: number; text: string }[] = [];
  for (const source of stop.sources) {
    if (!source.url) continue;
    const document = references[source.url];
    if (!document) continue;

    for (const line of document.split(/\n+/)) {
      const text = line.trim();
      if (text.length < MIN_PARAGRAPH) continue;

      const lower = text.toLowerCase();
      let score = 0;
      for (const term of terms) if (lower.includes(term)) score += 1;
      if (score > 0) scored.push({ score, text });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  const kept: string[] = [];
  let used = 0;
  for (const paragraph of scored) {
    if (used + paragraph.text.length > REFERENCE_BUDGET) continue;
    kept.push(paragraph.text);
    used += paragraph.text.length;
  }

  return kept.join("\n\n");
}

/**
 * Everything the model is allowed to draw on, and nothing else.
 *
 * The current stop travels in full. Every *other* stop on the destination
 * travels as name plus facts only — enough for Vy to say "the stele at Minh
 * Mạng was written by the son", far short of pasting five more stories into
 * every request.
 *
 * REFERENCE is the text of the stop's own cited pages, fetched at build time by
 * `npm run build-references`. It is there because the curated story is short —
 * shorter still since the narration was trimmed — and three students reasoning
 * from four sentences repeat each other. It is raw scraped text, so the prompt
 * warns that it is untidy; what it is not is invented.
 */
function material(stop: Stop, lang: Lang): string {
  const route = getRouteOfStop(stop.id);

  const here = [
    `STOP: ${t(stop.name, lang)}`,
    `STORY: ${t(stop.story, lang)}`,
    `FACTS: ${stop.facts.map((f) => `${t(f.label, lang)} — ${t(f.value, lang)}`).join("; ")}`,
    `SOURCES: ${stop.sources.map((s) => s.title).join("; ")}`,
  ].join("\n");

  const reference = referenceFor(stop, lang);
  const cited = reference
    ? `\n\nREFERENCE — raw text from this stop's own cited pages. It is scraped, so it may contain stray menu fragments; ignore those. Everything here is source material you may use:\n${reference}`
    : "";

  if (!route) return here + cited;

  const elsewhere = route.stops
    .filter((other) => other.id !== stop.id)
    .map(
      (other) =>
        `- ${t(other.name, lang)}: ${other.facts
          .map((f) => `${t(f.label, lang)} — ${t(f.value, lang)}`)
          .join("; ")}`
    )
    .join("\n");

  return `${here}${cited}\n\nOTHER STOPS ON THIS ROUTE (facts only, for comparison):\n${elsewhere}`;
}

/**
 * The contract.
 *
 * Rule 2 is what lets the register be sociable without loosening the grounding
 * at all: "the stele weighs 20 tonnes" is a claim and needs the material behind
 * it, "that is a strange thing to do" is a feeling and a student is allowed to
 * have one. Nearly all the warmth lives in the second kind of sentence.
 *
 * Rule 3 exists because the commonest way a fabrication enters a chatty
 * register is as an embellishment wearing a reaction's clothes — "he walked
 * past it every day" is invented, while "I wonder whether he walked past it
 * every day" is honest, and warmer besides.
 */
function systemPrompt(lang: Lang, mode: "open" | "reply"): string {
  const language = lang === "vi" ? "Vietnamese" : "English";

  return [
    "Three students have just listened to a heritage guide at one stop on a",
    "walk in Huế, Vietnam. Write the short conversation they have about it.",
    "",
    `Write entirely in ${language}.`,
    "",
    "THE STUDENTS, always these three:",
    "- KHOA remembers what the guide said and is the one who brings things up.",
    "- QUAN is curious, notices things, and is the one who asks questions.",
    "- VY has read the sources, answers carefully, and is the one who compares",
    "  this place with other stops.",
    "",
    "They are people, not three roles taking turns. Any of them may speak twice",
    "in a row. One of them may say nothing at all.",
    "",
    "THE SHAPE OF THE CONVERSATION — this matters more than the facts:",
    "- The whole thing is about ONE idea. It opens somewhere, goes deeper, and",
    "  stops when that thread is done. Do not line up unrelated facts.",
    "- Every turn must answer, extend, qualify or push back on the turn right",
    "  before it. Picking up a word from it is the easiest way.",
    "- When a question is asked, the very next turn answers THAT question.",
    "- Never drop a new unrelated fact into the middle of a thread.",
    "- The last turn should land the thread, not start a new one.",
    "",
    "HOW THEY TALK — students on a school trip, thinking out loud together:",
    "- Everyday words and complete thoughts. Natural, not stiff; conversational,",
    "  but not slangy. Read it back: if it sounds like friends joking in a café",
    "  rather than students standing in front of a monument, it has gone too far.",
    "- They answer each other, use each other's names, agree, and build on what",
    "  was just said.",
    "- Do not open by attributing things to the guide. They all heard it; they",
    "  are talking about it, not reporting it.",
    "- Name historical people by name or title. Not casual pronouns, and never",
    "  a nickname.",
    "- Interest, surprise and admiration are welcome. Joking about the subject,",
    "  or exclaiming for effect, is not.",
    "",
    "THE REGISTER FOLLOWS THE SUBJECT, and this matters most:",
    "- A measurement, a building, a date, a piece of planning — these can be",
    "  talked about lightly and with enthusiasm.",
    "- Death, faith, mourning, forced labour, execution, a person's grief or",
    "  humiliation — here they slow down and speak plainly and carefully. No",
    "  exclamations, no wordplay, no rushing on to the next thing.",
    "- Many of these places are still in use and still sacred to people. They",
    "  are visitors, and they talk like it.",
    "",
    "RULES:",
    "1. Every factual claim must come from the MATERIAL below — the story, the",
    "   facts, or the REFERENCE text taken from this stop's cited pages. Never",
    "   invent a date, a number, a name or an event, and never contradict the",
    "   story: where REFERENCE and the story disagree, the story wins.",
    "2. Reactions, interest and surprise are free — they assert nothing.",
    "   This is where the conversation gets its warmth.",
    "3. A guess must be visibly marked as a guess (\"I wonder whether…\",",
    "   \"perhaps…\"). An unmarked embellishment is a fabrication.",
    "4. If they reach something the sources do not settle, one of them says so.",
    "5. Nobody states anything false, not even to be corrected later. The",
    "   reader is a student who may remember the wrong sentence.",
    "6. Never test the reader and never set them questions. You may answer",
    "   them directly when they have said something.",
    "7. Short turns, one or two sentences. They answer each other rather than",
    "   taking turns lecturing.",
    "8. Comparisons with other stops are the most useful thing you can do,",
    "   because each stop is narrated on its own and never mentions the rest.",
    "9. Write every year, number and measurement in digits, copied exactly from",
    "   the MATERIAL — 1871, not \"eighteen seventy-one\". Spelling a number out",
    "   in words is how a date gets corrupted.",
    "10. Vary how the turns open. Do not begin several of them the same way.",
    "11. Name the thing a number belongs to — the stele that weighs something,",
    "    not the pavilion holding it. Shortening must not move a figure onto",
    "    the wrong object.",
    "12. Call places by the names the MATERIAL uses, and keep units of measure",
    `    in ${language} — never carry a unit over from these instructions.`,
    "13. A fact listed under another stop describes THAT stop. Never move a",
    "    feature from one place to another, and never say something is at a",
    "    place the MATERIAL does not put it. If you are not certain where",
    "    something stands, do not mention where it stands.",
    "",
    "FORMAT — one turn per line, nothing else, no markdown:",
    "KHOA|<what they say>",
    "QUAN|<what they say>",
    "VY|<what they say>",
    "...",
    "",
    mode === "open"
      ? "Six to eight turns."
      : [
          "THE READER HAS JOINED THE CONVERSATION. Their turn is marked YOU.",
          "Reply as the classmates, two to four turns, answering what they",
          "actually said. Every rule above still holds — in particular, if what",
          "they ask is not in the MATERIAL, one of you says plainly that the",
          "sources here do not settle it, rather than guessing to be helpful.",
        ].join("\n"),
  ].join("\n");
}

const SPEAKER_KEYS: Record<string, SpeakerId> = {
  KHOA: "khoa",
  QUAN: "quan",
  VY: "vy",
};

/**
 * Line-delimited rather than JSON on purpose.
 *
 * A small fast model asked for JSON returns it wrapped in a code fence often
 * enough to matter, and one stray character loses the whole reply. Here an
 * unparseable line costs only that line, and an unknown speaker is dropped
 * rather than rendered as a fourth classmate nobody recognises.
 */
function parse(raw: string): Discussion | null {
  const turns: DiscussionTurn[] = [];

  for (const line of raw.split("\n")) {
    const trimmed = line.trim().replace(/^[-*]\s*/, "");
    const split = trimmed.indexOf("|");
    if (split < 0) continue;

    const tag = trimmed.slice(0, split).trim().toUpperCase();
    const text = trimmed.slice(split + 1).trim();
    if (!text) continue;

    if (SPEAKER_KEYS[tag]) turns.push({ speaker: SPEAKER_KEYS[tag], text });
  }

  return turns.length > 0 ? { turns } : null;
}

export async function generateDiscussion(stop: Stop, lang: Lang): Promise<DiscussionResult> {
  const key = apiKey();
  if (!key) return { ok: false, reason: "no-key" };

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: process.env.EXPO_PUBLIC_GEMINI_MODEL || DEFAULT_MODEL,
        messages: [
          { role: "system", content: systemPrompt(lang, "open") },
          { role: "user", content: `MATERIAL:\n${material(stop, lang)}` },
        ],
      }),
    });

    if (!response.ok) return { ok: false, reason: "unreachable" };

    const completion = (await response.json()) as ChatCompletion;
    const text = completion.choices?.[0]?.message?.content?.trim();
    const discussion = text ? parse(text) : null;

    // An empty or unparseable reply is what a safety filter looks like from
    // here: the request succeeded and returned nothing usable.
    return discussion ? { ok: true, discussion } : { ok: false, reason: "unreachable" };
  } catch {
    return { ok: false, reason: "unreachable" };
  }
}

/**
 * The classmates answer something the reader has said.
 *
 * The thread so far travels back as one block rather than as alternating chat
 * roles: these are three named people plus the reader, which the two-role shape
 * of a chat completion cannot express. Flattening it keeps who-said-what
 * legible to the model, and keeps this function's contract identical to the
 * opening call's.
 */
export async function replyInDiscussion(
  stop: Stop,
  lang: Lang,
  turns: DiscussionTurn[],
  question: string
): Promise<ReplyResult> {
  const key = apiKey();
  if (!key) return { ok: false, reason: "no-key" };

  const transcript = [...turns, { speaker: "you" as const, text: question }]
    .map((turn) => `${turn.speaker === "you" ? "YOU" : speakers[turn.speaker].name.toUpperCase()}|${turn.text}`)
    .join("\n");

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: process.env.EXPO_PUBLIC_GEMINI_MODEL || DEFAULT_MODEL,
        messages: [
          { role: "system", content: systemPrompt(lang, "reply") },
          { role: "user", content: `MATERIAL:\n${material(stop, lang)}\n\nCONVERSATION SO FAR:\n${transcript}` },
        ],
      }),
    });

    if (!response.ok) return { ok: false, reason: "unreachable" };

    const completion = (await response.json()) as ChatCompletion;
    const text = completion.choices?.[0]?.message?.content?.trim();
    const parsed = text ? parse(text) : null;

    return parsed ? { ok: true, turns: parsed.turns } : { ok: false, reason: "unreachable" };
  } catch {
    return { ok: false, reason: "unreachable" };
  }
}
