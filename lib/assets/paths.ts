import { Directory, File, Paths } from "expo-file-system";

/**
 * Where a destination's downloaded media lives.
 *
 * `Paths.document`, never `Paths.cache`: the OS may purge the cache directory
 * whenever storage runs low, and doing that mid-walk would delete the narration
 * at the one moment the visitor is offline and cannot re-fetch it. Documents are
 * ours until the app or the user deletes them, which is why the passport screen
 * offers an explicit delete rather than leaving reclamation to the system.
 */
export function routeDirectory(routeId: string): Directory {
  return new Directory(Paths.document, "assets", routeId);
}

export function routeFile(routeId: string, relativePath: string): File {
  return new File(routeDirectory(routeId), ...relativePath.split("/"));
}

/** Conventional paths, mirroring the layout `build-asset-manifest.ts` stages. */
export const rel = {
  hero: () => "hero.jpg",
  photo: (slug: string) => `photos/${slug}.jpg`,
  audio: (slug: string, lang: string) => `audio/${slug}.${lang}.mp3`,
};
