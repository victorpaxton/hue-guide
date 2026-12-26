import type { Lang } from "../types/heritage";
import { requestGuide } from "./guideApi";

export interface GuideTurn {
  role: "user" | "assistant";
  text: string;
}

export type GuideResult =
  | { ok: true; text: string }
  | { ok: false; reason: "no-key" | "unreachable" };

export async function askAssistant(
  lang: Lang,
  history: GuideTurn[],
  stopId?: string
): Promise<GuideResult> {
  return requestGuide({
    action: "ask", lang, stopId,
    history: history.slice(-7).map(({ role, text }) => ({ role, text: text.slice(0, 1200) })),
  });
}
