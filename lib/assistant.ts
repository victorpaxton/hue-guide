import type { Lang } from "@/types/heritage";

/**
 * The assistant chat, spoken to Gemini.
 *
 * Plain `fetch` against Gemini's OpenAI-compatible endpoint rather than a
 * vendor SDK. That is not laziness: an SDK here would be one more major
 * dependency for a single POST, and the last one — `@anthropic-ai/sdk` — pulled
 * a Node credential chain into a React Native bundle, which is the entire
 * reason `metro.config.js` still stubs `node:*`.
 *
 * **This is deliberately ungrounded.** It replaced a per-stop guide that could
 * only rephrase the curated text in `data/routes/` and had to decline anything
 * absent from it. That constraint was the feature's safety model; the product
 * decision was to trade it for a companion that answers whatever a visitor
 * actually asks — where to eat, how to get around, what a word means.
 *
 * The consequence is the reason `assistantLabel` and `assistantIntro` exist and
 * are not decoration: replies here carry no citations and can be wrong, while
 * the stop screens beside them are written from sources. The interface has to
 * keep those two kinds of text visibly apart, because the app cannot.
 *
 * `data/routes/` remains the boundary of what *the app* claims. This is the
 * model talking, and it is labelled as such.
 */

const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";

/**
 * Flash-lite rather than the newest flash, measured rather than assumed.
 *
 * On a free key, `gemini-3.7-flash` returned 503 "experiencing high demand" on
 * every attempt, and `gemini-3.6-flash` answered correctly but took six to
 * twelve seconds. Flash-lite answers in about a second and keeps Vietnamese
 * diacritics intact — which is the whole reason this app is not on an
 * English-first model.
 *
 * Overridable because free-tier availability moves faster than this repo does —
 * set `EXPO_PUBLIC_GEMINI_MODEL` to switch without a code change. Model ids do
 * get retired: `gemini-2.5-flash` already 404s for new keys.
 */
const DEFAULT_MODEL = "gemini-3.5-flash-lite";

export interface GuideTurn {
  role: "user" | "assistant";
  text: string;
}

export type GuideResult =
  | { ok: true; text: string }
  | { ok: false; reason: "no-key" | "unreachable" };

/** Shape read back from the response. Only the fields actually used. */
interface ChatCompletion {
  choices?: {
    message?: { content?: string | null };
  }[];
}

function apiKey(): string | undefined {
  // Must stay a literal member expression: Expo inlines `EXPO_PUBLIC_*` at
  // build time by rewriting exactly this syntax, so a computed lookup reads
  // undefined on a device while working fine in Node.
  return process.env.EXPO_PUBLIC_GEMINI_API_KEY || undefined;
}

export const hasApiKey = (): boolean => Boolean(apiKey());

/**
 * `place` is the stop the visitor is standing at, when they opened the chat
 * from one. Only its name travels — none of the curated story, facts or
 * sources. It is there so "what am I looking at?" has an antecedent, not to
 * make the assistant an authority on the monument.
 */
function systemPrompt(lang: Lang, place?: string): string {
  const language = lang === "vi" ? "Vietnamese" : "English";

  return [
    "You are a friendly travel companion for a visitor in Huế, Vietnam.",
    `Always reply in ${language}, whatever language the question is asked in.`,
    place ? `The visitor is currently standing at ${place}.` : "",
    "",
    "Answer whatever they ask — food, transport, history, language, planning.",
    "They are outdoors on a phone, so keep it short: a few sentences, the",
    "answer first, no preamble and no restating the question.",
    "",
    "Say plainly when you are unsure or when something may have changed, such",
    "as opening hours or prices. A visitor acting on a confident wrong answer",
    "is worse off than one told to check.",
  ]
    .filter(Boolean)
    .join("\n");
}

export async function askAssistant(
  lang: Lang,
  history: GuideTurn[],
  place?: string
): Promise<GuideResult> {
  const key = apiKey();
  if (!key) return { ok: false, reason: "no-key" };

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      // Deliberately the minimum the endpoint needs. Every optional field is
      // another way to earn a 400 from a provider whose parameter set changes
      // between model generations. Length is governed by the system prompt
      // instead of by `max_tokens`, which on a thinking model is a budget the
      // reply shares with reasoning it never sees — capping it buys empty
      // replies.
      body: JSON.stringify({
        model: process.env.EXPO_PUBLIC_GEMINI_MODEL || DEFAULT_MODEL,
        messages: [
          { role: "system", content: systemPrompt(lang, place) },
          ...history.map((turn) => ({ role: turn.role, content: turn.text })),
        ],
      }),
    });

    if (!response.ok) return { ok: false, reason: "unreachable" };

    const completion = (await response.json()) as ChatCompletion;
    const text = completion.choices?.[0]?.message?.content?.trim();

    // An empty reply is what a safety filter looks like from here: the request
    // succeeded and returned no content.
    return text ? { ok: true, text } : { ok: false, reason: "unreachable" };
  } catch {
    return { ok: false, reason: "unreachable" };
  }
}
