import type { Passport } from "@/types/community";

// One small, last-confirmed snapshot. Never use this to establish identity.
const snapshotKey = "hue.passport.v1";
const maxAge = 24 * 60 * 60 * 1000;

export function forgetPassport() {
  try {
    localStorage.removeItem(snapshotKey);
  } catch {
    // Private browsing may disable storage.
  }
}

export function cachePassport(owner: string, book: Passport) {
  try {
    localStorage.setItem(snapshotKey, JSON.stringify({ owner, book, saved: Date.now() }));
  } catch {
    forgetPassport();
  }
}

export function cachedPassport(owner: string): Passport | undefined {
  try {
    const raw = localStorage.getItem(snapshotKey);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.owner !== owner || !Number.isFinite(saved.saved) || Date.now() - saved.saved > maxAge)
      throw new Error("Expired passport");
    // Project only passport fields; storage must not overwrite Zustand actions or preferences.
    const { generation, nickname, avatarId, attempts, listenedStopIds, visited, explored, stamps } =
      saved.book;
    if (
      typeof generation !== "string" ||
      !generation ||
      typeof nickname !== "string" ||
      !(avatarId === null || typeof avatarId === "string") ||
      !Number.isInteger(attempts) ||
      ![listenedStopIds, visited, explored].every(Array.isArray) ||
      !stamps ||
      typeof stamps !== "object" ||
      Object.values<Passport["stamps"][string]>(stamps).some((stamp) => typeof stamp?.earnedAt !== "string")
    )
      throw new Error("Invalid passport");
    return { generation, nickname, avatarId, attempts, listenedStopIds, visited, explored, stamps };
  } catch {
    forgetPassport();
    return;
  }
}

// Session-only reads. Entries contain parsed values, never single-use Response bodies.
// Evict by count as well as expiry: a page of activity photos can be several MB.
const clearers = new Set<() => void>();

export function clearAccountReads() {
  for (const clear of clearers) clear();
}

// Construct once at module scope, never during render.
export function readCache<T>(limit: number, ttl: number) {
  const entries = new Map<
    string,
    { value: Promise<T>; expires: number; timer?: ReturnType<typeof setTimeout> }
  >();
  function remove(key: string) {
    clearTimeout(entries.get(key)?.timer);
    entries.delete(key);
  }
  function clear() {
    for (const key of entries.keys()) remove(key);
  }
  clearers.add(clear);
  function read(key: string, fetchValue: () => Promise<T>) {
    const existing = entries.get(key);
    // Background tabs can suspend expiry timers.
    if (existing && existing.expires > Date.now()) return existing.value;
    if (existing) remove(key);
    if (entries.size >= limit) remove(entries.keys().next().value!);
    const value = fetchValue();
    entries.set(key, { value, expires: Infinity });
    function expire() {
      if (entries.get(key)?.value === value) remove(key);
    }
    value.then(() => {
      const entry = entries.get(key);
      if (entry?.value !== value) return;
      if (ttl) {
        entry.expires = Date.now() + ttl;
        entry.timer = setTimeout(expire, ttl);
      } else expire();
    }, expire);
    return value;
  }
  return { read, clear };
}
