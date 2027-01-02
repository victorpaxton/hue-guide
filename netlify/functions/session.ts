import { getStop } from "../../lib/content";
import {
  cookie,
  credential,
  failure,
  identity,
  neonAuth,
  origin,
  Problem,
  readBody,
  response,
  tokenFrom,
} from "../../server/session";

export const config = {
  path: "/api/session",
  rateLimit: { windowLimit: 80, windowSize: 60, aggregateBy: ["ip"] },
};

// Never bounce the OAuth verifier to a caller-selected host, API or arbitrary
// page. Keep only known screens and the minimum state to reopen a story.
function destination(value: unknown) {
  if (typeof value !== "string" || !value.startsWith("/") || value.length > 500) return "/";
  const url = new URL(value, origin());
  if (url.origin !== origin()) return "/";
  if (["/passport", "/route", "/settings", "/assistant"].includes(url.pathname)) return url.pathname;
  const id = url.searchParams.get("id");
  if (url.pathname === "/tour" && id && getStop(id)) return "/tour?id=" + encodeURIComponent(id);
  const match = url.pathname.match(/^\/(stop|check|discussion|photo|gallery)\/([a-z0-9.-]+)$/);
  return match && getStop(match[2]) ? url.pathname : "/";
}

export default async function session(request: Request) {
  try {
    const { action, email, password, otp, verifier, returnTo } = await readBody(request);
    const headers = new Headers();
    const token = credential(request);
    const google = process.env.HUE_GOOGLE === "true";
    if (action === "status") {
      if (!token) return response({ google });
      try {
        return response({ google, member: await identity(token) });
      } catch (error) {
        if (error instanceof Problem && error.status === 401) return response({ google });
        throw error;
      }
    }
    if (action === "logout") {
      headers.set("Set-Cookie", cookie("login", "", 0));
      if (token) await neonAuth("sign-out", {}, token).catch(() => undefined);
      return response({ ok: true }, 200, headers);
    }

    let login: string | undefined;
    if (action === "google" && google) {
      const back = destination(returnTo);
      const result = await neonAuth("sign-in/social", {
        provider: "google",
        callbackURL: origin() + back,
        disableRedirect: true,
      });
      const challenge = tokenFrom(result.headers, true);
      const { url } = (await result.json()) as { url?: string };
      if (!result.ok || !challenge || !url || new URL(url).origin !== "https://accounts.google.com")
        throw new Problem(502);
      headers.set("Set-Cookie", cookie("oauth", challenge, 600));
      return response({ url }, 200, headers);
    } else if (action === "exchange" && google) {
      const challenge = credential(request, true);
      if (!challenge || typeof verifier !== "string" || verifier.length > 2048) throw new Problem(400);
      const result = await neonAuth(
        "get-session?neon_auth_session_verifier=" + encodeURIComponent(verifier),
        undefined,
        challenge,
      );
      if (result.ok) login = tokenFrom(result.headers);
    } else {
      if (typeof email !== "string" || email.length > 254 || !/^\S+@\S+\.\S+$/.test(email))
        throw new Problem(400);
      if (action === "resend") {
        const result = await neonAuth("email-otp/send-verification-otp", {
          email,
          type: "email-verification",
        });
        if (!result.ok) throw new Problem(400);
        return response({ sent: true });
      }
      if (action === "verify" && (typeof otp !== "string" || !/^\d{4,10}$/.test(otp)))
        throw new Problem(400);
      if (
        action !== "verify" &&
        (typeof password !== "string" || password.length < 8 || password.length > 128)
      )
        throw new Problem(400);
      if (action !== "register" && action !== "verify" && action !== "login") throw new Problem(400);
      const result =
        action === "register"
          ? await neonAuth("sign-up/email", { email, password, name: "Hue Guide" })
          : action === "verify"
            ? await neonAuth("email-otp/verify-email", { email, otp })
            : await neonAuth("sign-in/email", { email, password });
      if (!result.ok) {
        const data = (await result.json()) as { code?: string };
        if (data.code === "EMAIL_NOT_VERIFIED") return response({ verify: true });
        throw new Problem(400);
      }
      if (action === "register") return response({ verify: true });
      login = tokenFrom(result.headers);
      if (action === "verify" && !login) return response({ verified: true });
    }
    if (!login) throw new Problem(401);
    const member = await identity(login);
    headers.set("Set-Cookie", cookie("login", login, (member.expires - Date.now()) / 1000));
    return response({ member }, 200, headers);
  } catch (error) {
    return failure(error);
  }
}
