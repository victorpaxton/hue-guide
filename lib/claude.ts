import Anthropic from "@anthropic-ai/sdk";

import { getRouteOfStop, t } from "@/lib/content";
import type { Lang, Stop } from "@/types/heritage";

const MODEL = "claude-opus-5";

export interface GuideTurn {
  role: "user" | "assistant";
  text: string;
}

export type GuideResult =
  | { ok: true; text: string }
  | { ok: false; reason: "no-key" | "unreachable" };

function apiKey(): string | undefined {
  return process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY || undefined;
}

export const hasApiKey = (): boolean => Boolean(apiKey());

/**
 * The guide may only rephrase the curated text — never add to it.
 *
 * This is the whole safety model for the feature: if a claim is not in
 * data/route.ts it cannot be said, and a visible refusal is the correct answer
 * rather than a failure. Heritage content that quietly invents dates and
 * emperors would be worse than no content at all.
 */
function systemPrompt(stop: Stop, lang: Lang): string {
  const language = lang === "vi" ? "Vietnamese" : "English";
  const site = getRouteOfStop(stop.id);

  return [
    `You are a heritage guide at ${site ? t(site.name, "en") : "this site"}, talking to a visitor`,
    `standing at ${t(stop.name, "en")}. Reply in ${language}.`,
    "",
    "Answer only from the reference text below. If the answer is not there,",
    "say so plainly and name something in the reference you can talk about",
    "instead. Never state a date, name, or event that is absent from it —",
    "declining is the correct answer, not a failure.",
    "",
    "Keep replies to two or three sentences. The visitor is standing outdoors",
    "reading this on a phone, so lead with the answer and skip preamble,",
    "caveats, and restating the question.",
    "",
    "<reference>",
    `Name: ${t(stop.name, lang)}`,
    `Summary: ${t(stop.summary, lang)}`,
    "",
    t(stop.story, lang),
    "",
    ...stop.facts.map((fact) => `- ${t(fact.label, lang)}: ${t(fact.value, lang)}`),
    "</reference>",
  ].join("\n");
}

export async function askGuide(
  stop: Stop,
  lang: Lang,
  history: GuideTurn[]
): Promise<GuideResult> {
  const key = apiKey();
  if (!key) return { ok: false, reason: "no-key" };

  const client = new Anthropic({ apiKey: key });

  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 4096,
      // Thinking is on by default on this model and shares the max_tokens
      // budget with the reply. Low effort keeps latency tolerable on mobile
      // data without disabling thinking, which has its own failure modes.
      output_config: { effort: "low" },
      system: systemPrompt(stop, lang),
      messages: history.map((turn) => ({ role: turn.role, content: turn.text })),
    });

    if (response.stop_reason === "refusal") {
      return { ok: false, reason: "unreachable" };
    }

    const text = response.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("\n")
      .trim();

    return text ? { ok: true, text } : { ok: false, reason: "unreachable" };
  } catch {
    return { ok: false, reason: "unreachable" };
  }
}
