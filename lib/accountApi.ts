import type { Member } from "@/types/community";

let current: Member | undefined;
let invalidate: (() => void) | undefined;

export function bindSession(member?: Member, onExpiry?: () => void) {
  current = member;
  invalidate = onExpiry;
}

export function accountHeaders(): Record<string, string> {
  return current ? { "X-Hue-Account": current.id } : {};
}

export class ApiError extends Error {
  constructor(
    readonly status: number,
    reason: string,
  ) {
    super(reason);
  }
}

// A browser-only, same-origin backend. Never expose a session token to JS.
export async function post(
  path: "session" | "community" | "souvenir" | "activities",
  body: object | Blob,
  headers: Record<string, string> = {},
) {
  const member = current;
  const protectedRequest = path !== "session";
  if (process.env.EXPO_OS !== "web") throw new ApiError(503, "unavailable");
  if (protectedRequest && (!member || member.expires <= Date.now())) {
    invalidate?.();
    throw new ApiError(401, "expired");
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);
  try {
    const file = body instanceof Blob;
    const result = await fetch("/api/" + path, {
      method: "POST",
      credentials: "same-origin",
      signal: controller.signal,
      headers: {
        "Content-Type": file ? "image/jpeg" : "application/json",
        ...accountHeaders(),
        ...headers,
      },
      body: file ? body : JSON.stringify(body),
    });
    if (protectedRequest && member !== current) throw new ApiError(401, "expired");
    if (!result.ok) {
      if (protectedRequest && result.status === 401) invalidate?.();
      const data = (await result.json().catch(() => null)) as { error?: string } | null;
      throw new ApiError(result.status, data?.error ?? "unavailable");
    }
    if (!result.headers.get("content-type")?.match(/^(application\/json|image\/jpeg)/))
      throw new ApiError(503, "unavailable");
    return result;
  } finally {
    clearTimeout(timeout);
  }
}

export async function request<T>(body: object): Promise<T> {
  return (await post("community", body)).json();
}

export interface AuthResult {
  google?: boolean;
  member?: Member;
  verify?: boolean;
  verified?: boolean;
  sent?: boolean;
}

export async function authenticate(fields: {
  action: string;
  email?: string;
  password?: string;
  otp?: string;
}): Promise<AuthResult> {
  if (fields.action === "google") {
    const { url } = (await (
      await post("session", { action: "google", returnTo: location.pathname + location.search })
    ).json()) as { url: string };
    location.assign(url);
    return {};
  }
  if (fields.action === "status" && process.env.EXPO_OS === "web") {
    const url = new URL(location.href);
    const verifier = url.searchParams.get("neon_auth_session_verifier");
    if (verifier) {
      url.searchParams.delete("neon_auth_session_verifier");
      history.replaceState(history.state, "", url.href);
      return (await post("session", { action: "exchange", verifier })).json();
    }
  }
  return (await post("session", fields)).json();
}
