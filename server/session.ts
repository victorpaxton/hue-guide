// Only Netlify talks to Managed Better Auth. Never pass through an arbitrary
// provider path, request header, response body or client-supplied user ID.
export class Problem extends Error {
  constructor(
    readonly status: number,
    message = "invalid",
  ) {
    super(message);
  }
}

export function response(body: unknown, status = 200, headers?: Headers) {
  const safe = new Headers(headers);
  safe.set("Cache-Control", "private, no-store");
  return Response.json(body, { status, headers: safe });
}

export function failure(error: unknown) {
  return error instanceof Problem
    ? response({ error: error.message }, error.status)
    : response({ error: "unavailable" }, 503);
}

export function origin() {
  const site = process.env.APP_ORIGIN;
  if (!site) throw new Problem(503, "unavailable");
  return new URL(site).origin;
}

export function validateOrigin(request: Request) {
  const source = request.headers.get("origin");
  if ((source && source !== origin()) || request.headers.get("sec-fetch-site") === "cross-site") {
    throw new Problem(403);
  }
}

export async function readBody(request: Request, max = 16384): Promise<Record<string, unknown>> {
  if (request.method !== "POST") throw new Problem(405);
  validateOrigin(request);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") throw new Problem(415);
  if (Number(request.headers.get("content-length")) > max) throw new Problem(413);
  const bytes = await request.arrayBuffer();
  if (bytes.byteLength > max) throw new Problem(413);
  let body: unknown;
  try {
    body = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new Problem(400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) throw new Problem(400);
  return body as Record<string, unknown>;
}

const sessionName = "__Secure-neon-auth.session_token";
const challengeNames = ["__Secure-neon-auth.session_challenge", "__Secure-neon-auth.session_challange"];

export function tokenFrom(headers: Headers, challenge = false) {
  const pair = headers
    .getSetCookie()
    .map((c) => c.split(";")[0])
    .find((c) => (challenge ? challengeNames : [sessionName]).some((name) => c.startsWith(name + "=")));
  return pair && pair.split("=")[1] ? pair : undefined;
}

function name(kind: "login" | "oauth") {
  return (origin().startsWith("https:") ? "__Host-" : "") + "hue-" + kind;
}

export function cookie(kind: "login" | "oauth", value: string, seconds: number) {
  return (
    name(kind) +
    "=" +
    encodeURIComponent(value) +
    "; Path=/; HttpOnly; SameSite=Lax; Max-Age=" +
    Math.max(0, Math.floor(seconds)) +
    (origin().startsWith("https:") ? "; Secure" : "")
  );
}

export function credential(request: Request, challenge = false) {
  const key = name(challenge ? "oauth" : "login") + "=";
  const raw = request.headers
    .get("cookie")
    ?.split(/; */)
    .find((c) => c.startsWith(key))
    ?.slice(key.length);
  if (!raw) return;
  const pair = decodeURIComponent(raw);
  if (
    !/[;\s,]/.test(pair) &&
    pair.length <= 2048 &&
    (challenge ? challengeNames : [sessionName]).some((n) => pair.startsWith(n + "="))
  )
    return pair;
}

export async function neonAuth(path: string, body?: object, token?: string) {
  const url = process.env.NEON_AUTH_BASE_URL?.replace(/\/+$/, "");
  if (!url) throw new Problem(503, "unavailable");
  const result = await fetch(url + "/" + path, {
    method: body ? "POST" : "GET",
    headers: {
      Origin: origin(),
      "x-neon-auth-middleware": "true",
      ...(body && { "Content-Type": "application/json" }),
      ...(token && { Cookie: token }),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(9500),
    redirect: "manual",
  });
  if (result.status >= 500) throw new Problem(503, "unavailable");
  if (result.status === 429) throw new Problem(429, "slow");
  return result;
}

export async function identity(token?: string) {
  if (!token) throw new Problem(401, "expired");
  const result = await neonAuth("get-session?disableCookieCache=true", undefined, token);
  if (!result.ok) throw new Problem(401, "expired");
  const data = (await result.json()) as {
    user?: { id: string; emailVerified: boolean };
    session?: { expiresAt: string; userId: string };
  } | null;
  const id = data?.user?.id;
  const expires = Date.parse(data?.session?.expiresAt ?? "");
  if (typeof id !== "string" || id !== data?.session?.userId || !(expires > Date.now()))
    throw new Problem(401, "expired");
  if (data?.user?.emailVerified !== true) throw new Problem(403, "verify");
  return { id, expires };
}

export async function authenticate(request: Request) {
  validateOrigin(request);
  const member = await identity(credential(request));
  // A different tab may have changed the browser cookie after a request was queued.
  if (request.headers.get("x-hue-account") !== member.id) throw new Problem(401, "expired");
  return member;
}
