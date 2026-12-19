import type { Manifest } from "./types";

export { rel } from "./paths";

const CACHE_NAME = "hue-guide-assets-v1";
const STORAGE_KEY = "hue-guide:manifests";

/** "<routeId>/<relativePath>" -> blob: URL (or remote URL until blobs are restored). */
const index = new Map<string, string>();
const manifests = new Map<string, Manifest>();

const key = (routeId: string, relativePath: string) => `${routeId}/${relativePath}`;

// Stable cache key, independent of the Cloudinary base URL.
const cacheKey = (routeId: string, relativePath: string) =>
  `${location.origin}/__assets/${routeId}/${relativePath}`;

function baseUrl(): string | undefined {
  const raw = process.env.EXPO_PUBLIC_ASSET_BASE_URL;
  return raw ? raw.replace(/\/+$/, "") : undefined;
}

function assetUrl(base: string, routeId: string, relativePath: string): string {
  if (!base.includes("{kind}")) return `${base}/${routeId}/${relativePath}`;
  const kind = relativePath.endsWith(".mp3")
    ? "video"
    : relativePath.endsWith(".jpg")
      ? "image"
      : "raw";
  return `${base.replace("{kind}", kind)}/${routeId}/${relativePath}`;
}

export function remoteConfigured(): boolean {
  return baseUrl() !== undefined;
}

// ---- persistence of the manifest list (sync, so isDownloaded() is right at startup)

function loadPersisted(): Record<string, Manifest> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(manifests)));
  } catch {
    /* storage full or blocked: downloads still work for this session */
  }
}

async function openCache(): Promise<Cache> {
  // Cache Storage only exists on HTTPS or localhost.
  if (typeof caches === "undefined") {
    throw new Error("Offline storage needs HTTPS");
  }
  return caches.open(CACHE_NAME);
}

function setBlobUrl(k: string, blob: Blob) {
  const old = index.get(k);
  if (old?.startsWith("blob:")) URL.revokeObjectURL(old);
  index.set(k, URL.createObjectURL(blob));
}

// ---- hydrate

async function restoreBlobs() {
  if (typeof caches === "undefined") return;
  try {
    const cache = await openCache();
    for (const [routeId, manifest] of [...manifests]) {
      const found: Array<[string, Blob]> = [];
      let complete = true;
      for (const entry of manifest.files) {
        const res = await cache.match(cacheKey(routeId, entry.path));
        if (!res) {
          complete = false;
          break;
        }
        found.push([entry.path, await res.blob()]);
      }
      if (complete) {
        for (const [path, blob] of found) setBlobUrl(key(routeId, path), blob);
      } else {
        // Browser evicted some files: treat the route as not downloaded.
        manifests.delete(routeId);
        persist();
      }
    }
  } catch {
    /* leave the remote-URL fallback in place */
  }
}

export function hydrate(routeIds: string[]): void {
  index.clear();
  manifests.clear();
  if (typeof localStorage === "undefined") return; // static rendering in Node

  const saved = loadPersisted();
  for (const routeId of routeIds) {
    if (saved[routeId]) manifests.set(routeId, saved[routeId]);
  }
  void restoreBlobs();
}

// ---- lookups

// export function localUri(routeId: string, relativePath: string): string | undefined {
//   const hit = index.get(key(routeId, relativePath));
//   if (hit) return hit;

//   // Downloaded, but blobs not restored yet: play from the network meanwhile.
//   const base = baseUrl();
//   if (base && manifests.has(routeId)) return assetUrl(base, routeId, relativePath);
//   return undefined;
// }

function isOnline(): boolean {
  return typeof navigator === "undefined" ? true : navigator.onLine;
}

export function localUri(routeId: string, relativePath: string): string | undefined {
  // 1) A downloaded copy wins: it works offline and costs no data.
  const hit = index.get(key(routeId, relativePath));
  if (hit) return hit;

  const base = baseUrl();
  if (!base) return undefined;

  // 2) Downloaded, but the blobs are not restored yet: use the network meanwhile.
  if (manifests.has(routeId)) return assetUrl(base, routeId, relativePath);

  // 3) Not downloaded, but there is a connection: stream the recorded voice.
  if (relativePath.endsWith(".mp3") && isOnline()) return assetUrl(base, routeId, relativePath);

  // 4) Otherwise undefined: the caller falls back to text-to-speech.
  return undefined;
}

export function isDownloaded(routeId: string): boolean {
  return manifests.has(routeId);
}

export function downloadedBytes(routeId: string): number {
  return manifests.get(routeId)?.totalBytes ?? 0;
}

// ---- download / delete

async function fetchManifest(routeId: string): Promise<Manifest> {
  const base = baseUrl();
  if (!base) throw new Error("EXPO_PUBLIC_ASSET_BASE_URL is not set");
  const response = await fetch(assetUrl(base, routeId, "manifest.json"));
  console.log("[download] manifest status =", response.status);
  if (!response.ok) throw new Error(`manifest ${response.status}`);
  return (await response.json()) as Manifest;
}

export async function downloadRoute(
  routeId: string,
  onProgress?: (fraction: number) => void
): Promise<void> {
  const base = baseUrl();
  console.log("[download] base =", base);
  if (base) console.log("[download] manifest url =", assetUrl(base, routeId, "manifest.json"));
  if (!base) throw new Error("EXPO_PUBLIC_ASSET_BASE_URL is not set");

  const manifest = await fetchManifest(routeId);
  const cache = await openCache();

  let done = 0;
  for (const entry of manifest.files) {
    const ck = cacheKey(routeId, entry.path);

    if (!(await cache.match(ck))) {
      const response = await fetch(assetUrl(base, routeId, entry.path));
      if (!response.ok) throw new Error(`${entry.path} ${response.status}`);
      await cache.put(ck, response); // throws QuotaExceededError if storage is full
    }

    const stored = await cache.match(ck);
    if (stored) setBlobUrl(key(routeId, entry.path), await stored.blob());

    done += 1;
    onProgress?.(done / manifest.files.length);
  }

  // Manifest last, same as native: an interrupted download never looks complete.
  manifests.set(routeId, manifest);
  persist();
}

export function deleteRoute(routeId: string): void {
  const manifest = manifests.get(routeId);
  manifests.delete(routeId);
  persist();
  if (!manifest) return;

  for (const entry of manifest.files) {
    const k = key(routeId, entry.path);
    const url = index.get(k);
    if (url?.startsWith("blob:")) URL.revokeObjectURL(url);
    index.delete(k);
  }

  void (async () => {
    try {
      const cache = await openCache();
      for (const entry of manifest.files) {
        await cache.delete(cacheKey(routeId, entry.path));
      }
    } catch {
      /* nothing cached */
    }
  })();
}