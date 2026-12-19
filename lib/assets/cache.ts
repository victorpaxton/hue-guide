import { Directory, File } from "expo-file-system";

import { rel, routeDirectory, routeFile } from "./paths";
import type { Manifest } from "./types";

/**
 * Downloaded media for a destination, and the synchronous index the rest of the
 * app reads through.
 *
 * Everything outside this module asks "do I have a local file for this?" and
 * gets an answer without awaiting, because `getStopPhoto` and friends are called
 * during render. That is only possible because the index is built once at start
 * from what is already on disk — `hydrate()` — and kept current by the download
 * and delete paths. A miss is never an error: the caller falls back to the
 * bundled thumbnail or to text-to-speech.
 */

/** `"<routeId>/<relativePath>"` -> `file://` URI. */
const index = new Map<string, string>();
const manifests = new Map<string, Manifest>();

const key = (routeId: string, relativePath: string) => `${routeId}/${relativePath}`;

function baseUrl(): string | undefined {
  const raw = process.env.EXPO_PUBLIC_ASSET_BASE_URL;
  return raw ? raw.replace(/\/+$/, "") : undefined;
}

/**
 * Build a delivery URL for one file.
 *
 * A plain static host (Cloudflare Pages, S3, R2) serves paths verbatim, so the
 * base is just a prefix. Cloudinary instead splits delivery by resource type —
 * images under `/image/upload/`, audio under `/video/upload/` (it classifies
 * MP3 as video), everything else under `/raw/upload/`. Putting a `{kind}`
 * placeholder in the base URL covers both shapes with one setting:
 *
 *   https://res.cloudinary.com/<cloud>/{kind}/upload
 *   https://cultural-assets.pages.dev
 */
function assetUrl(base: string, routeId: string, relativePath: string): string {
  if (!base.includes("{kind}")) return `${base}/${routeId}/${relativePath}`;

  const kind = relativePath.endsWith(".mp3")
    ? "video"
    : relativePath.endsWith(".jpg")
      ? "image"
      : "raw";
  return `${base.replace("{kind}", kind)}/${routeId}/${relativePath}`;
}

/** True when a bucket has been configured. Without one the app stays bundled-only. */
export function remoteConfigured(): boolean {
  return baseUrl() !== undefined;
}

function readManifest(routeId: string): Manifest | undefined {
  const file = new File(routeDirectory(routeId), "manifest.json");
  if (!file.exists) return undefined;
  try {
    return JSON.parse(file.textSync()) as Manifest;
  } catch {
    // A truncated manifest means an interrupted download; treat the whole
    // destination as absent so the next attempt starts clean.
    return undefined;
  }
}

/**
 * Rebuild the index from disk. Call once, before the first render that reads an
 * asset. Cheap: it stats the files a manifest already lists rather than walking
 * the tree.
 */
export function hydrate(routeIds: string[]): void {
  index.clear();
  manifests.clear();

  for (const routeId of routeIds) {
    const manifest = readManifest(routeId);
    if (!manifest) continue;

    let complete = true;
    for (const entry of manifest.files) {
      const file = routeFile(routeId, entry.path);
      if (!file.exists) {
        complete = false;
        break;
      }
      index.set(key(routeId, entry.path), file.uri);
    }

    // A partial download is worse than none: the visitor would get four stories
    // and silence at the fifth. Drop it and let them download again.
    if (complete) manifests.set(routeId, manifest);
    else for (const entry of manifest.files) index.delete(key(routeId, entry.path));
  }
}

/** Synchronous lookup. `undefined` means "not downloaded", not "error". */
// export function localUri(routeId: string, relativePath: string): string | undefined {
//   return index.get(key(routeId, relativePath));
// }

export function localUri(routeId: string, relativePath: string): string | undefined {
  const local = index.get(key(routeId, relativePath));
  if (local) return local;                       // downloaded copy first

  const base = baseUrl();
  if (base && relativePath.endsWith(".mp3")) return assetUrl(base, routeId, relativePath);
  return undefined;
}

export function isDownloaded(routeId: string): boolean {
  return manifests.has(routeId);
}

export function downloadedBytes(routeId: string): number {
  return manifests.get(routeId)?.totalBytes ?? 0;
}

async function fetchManifest(routeId: string): Promise<Manifest> {
  const base = baseUrl();
  if (!base) throw new Error("EXPO_PUBLIC_ASSET_BASE_URL is not set");

  const response = await fetch(assetUrl(base, routeId, "manifest.json"));
  if (!response.ok) throw new Error(`manifest ${response.status}`);
  return (await response.json()) as Manifest;
}

/**
 * Download every file a destination needs, reporting progress per file.
 *
 * The manifest is written **last**. Until it exists `hydrate()` treats the
 * destination as absent, so an interrupted download leaves stray files rather
 * than a half-usable route that looks complete.
 */
export async function downloadRoute(
  routeId: string,
  onProgress?: (fraction: number) => void
): Promise<void> {
  const base = baseUrl();
  if (!base) throw new Error("EXPO_PUBLIC_ASSET_BASE_URL is not set");

  const manifest = await fetchManifest(routeId);
  const dir = routeDirectory(routeId);
  if (!dir.exists) dir.create({ intermediates: true });

  let done = 0;
  for (const entry of manifest.files) {
    const target = routeFile(routeId, entry.path);
    const parent = target.parentDirectory;
    if (!parent.exists) parent.create({ intermediates: true });

    if (!target.exists || target.size !== entry.bytes) {
      if (target.exists) target.delete();
      await File.downloadFileAsync(assetUrl(base, routeId, entry.path), target);
    }

    index.set(key(routeId, entry.path), target.uri);
    done += 1;
    onProgress?.(done / manifest.files.length);
  }

  const manifestFile = new File(dir, "manifest.json");
  if (manifestFile.exists) manifestFile.delete();
  manifestFile.create();
  manifestFile.write(JSON.stringify(manifest));
  manifests.set(routeId, manifest);
}

/** Remove a destination's media and free the space. */
export function deleteRoute(routeId: string): void {
  const dir: Directory = routeDirectory(routeId);
  if (dir.exists) dir.delete();

  const manifest = manifests.get(routeId);
  if (manifest) for (const entry of manifest.files) index.delete(key(routeId, entry.path));
  manifests.delete(routeId);
}

export { rel };
