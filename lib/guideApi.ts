import type { Lang } from "../types/heritage";
import { accountHeaders } from "./accountApi";
import type { GuideResult, GuideTurn } from "./assistant";
import type { DiscussionResult, DiscussionTurn, ReplyResult } from "./discussion";

// Browser requests stay on the same origin. Native builds need an absolute URL.
function origin() {
  return process.env.EXPO_OS === "web" ? "" : process.env.EXPO_PUBLIC_AI_BASE_URL?.replace(/\/+$/, "");
}

export const hasGuideEndpoint = () => process.env.EXPO_OS === "web" || Boolean(origin());
export const QUESTION_LIMIT = 800;

type Ask = { action: "ask"; lang: Lang; history: GuideTurn[]; stopId?: string };
type Open = { action: "open"; lang: Lang; stopId: string };
type Reply = { action: "reply"; lang: Lang; stopId: string; turns: DiscussionTurn[]; question: string };

export function requestGuide(body: Ask): Promise<GuideResult>;
export function requestGuide(body: Open): Promise<DiscussionResult>;
export function requestGuide(body: Reply): Promise<ReplyResult>;
export async function requestGuide(body: Ask | Open | Reply): Promise<GuideResult | DiscussionResult | ReplyResult> {
  const base = origin();
  if (!hasGuideEndpoint()) return { ok: false, reason: "no-key" };
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 29000);
  try {
    const response = await fetch(`${base}/api/guide`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...accountHeaders() },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (response.status === 503) return { ok: false, reason: "no-key" };
    if (!response.ok) return { ok: false, reason: "unreachable" };
    return await response.json();
  } catch {
    return { ok: false, reason: "unreachable" };
  } finally {
    clearTimeout(timeout);
  }
}
