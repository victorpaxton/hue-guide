import type { GuideTurn } from "../../lib/assistant";
import { getStop } from "../../lib/content";
import type { DiscussionTurn } from "../../lib/discussion";
import { answer } from "../../server/assistant";
import { discuss } from "../../server/discussion";
import { authenticate, failure } from "../../server/session";

// Netlify enforces this at the edge, across function instances.
export const config = {
  path: "/api/guide",
  rateLimit: { windowLimit: 20, windowSize: 60, aggregateBy: ["ip"] },
};

const MAX_BYTES = 48 * 1024;

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

function fields(value: unknown, allowed: string[]): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value) &&
    Object.keys(value).every((key) => allowed.includes(key));
}

function text(value: unknown, max: number): value is string {
  return typeof value === "string" && value.length <= max && value.trim().length > 0;
}

function isGuideTurn(turn: unknown): turn is GuideTurn {
  return fields(turn, ["role", "text"]) && (turn.role === "user" || turn.role === "assistant") &&
    text(turn.text, turn.role === "user" ? 800 : 1200);
}

function isDiscussionTurn(turn: unknown): turn is DiscussionTurn {
  return fields(turn, ["speaker", "text"]) &&
    ["khoa", "quan", "vy", "you"].some((id) => id === turn.speaker) && text(turn.text, 800);
}

export default async function guide(request: Request): Promise<Response> {
  try {
    await authenticate(request);
    return handleGuide(request);
  } catch (error) {
    return failure(error);
  }
}

export async function handleGuide(request: Request): Promise<Response> {
  if (request.method !== "POST") return json({ ok: false }, 405);
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return json({ ok: false }, 415);
  }
  if (Number(request.headers.get("content-length")) > MAX_BYTES) return json({ ok: false }, 413);
  const invalid = () => json({ ok: false }, 400);
  let body: unknown;
  try {
    const bytes = await request.arrayBuffer();
    if (bytes.byteLength > MAX_BYTES) return json({ ok: false }, 413);
    body = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return invalid();
  }

  const common = ["action", "lang", "stopId"];
  if (!fields(body, [...common, "history", "turns", "question"])) return invalid();
  const { action, lang, stopId, history, turns, question } = body;
  if (lang !== "vi" && lang !== "en") return invalid();
  const stop = typeof stopId === "string" ? getStop(stopId) : undefined;
  if (stopId !== undefined && !stop) return invalid();

  // Only accept guide operations. Never accept client prompts, model names,
  // source material or an upstream URL. Rebuild context from the route registry.
  const unavailable = () => json({ ok: false, reason: "no-key" }, 503);
  const configured = Boolean(process.env.GEMINI_API_KEY?.trim());
  try {
    if (action === "ask") {
      if (!fields(body, [...common, "history"]) || !Array.isArray(history) || history.length > 7 ||
          !history.every(isGuideTurn) || history[history.length - 1]?.role !== "user") return invalid();
      if (!configured) return unavailable();
      return json({ ok: true, text: await answer(lang, history, stop?.id) });
    }
    if (!stop) return invalid();
    if (action === "open" && fields(body, common)) {
      if (!configured) return unavailable();
      return json({ ok: true, discussion: { turns: await discuss(stop, lang) } });
    }
    if (action === "reply" && fields(body, [...common, "turns", "question"])) {
      if (!text(question, 800) || !Array.isArray(turns) || !turns.length || turns.length > 12 ||
          !turns.every(isDiscussionTurn)) return invalid();
      if (!configured) return unavailable();
      return json({ ok: true, turns: await discuss(stop, lang, [...turns, { speaker: "you", text: question }]) });
    }
    return invalid();
  } catch {
    return json({ ok: false, reason: "unreachable" }, 502);
  }
}
