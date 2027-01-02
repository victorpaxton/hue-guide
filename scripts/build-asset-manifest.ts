/**
 * Stage each destination's media for upload, with a manifest the app can use to
 * download it.
 *
 *   npm run build-manifest
 *
 * Writes `.asset-dist/<routeId>/` containing the files plus `manifest.json`.
 * Upload the contents of `.asset-dist/` to the bucket root, preserving paths.
 *
 * Paths are derived from the route data, not from a hand-maintained list, which
 * is why `constants/images.ts` keeps assets in per-route folders. If a stop's
 * file is missing this reports it rather than emitting a manifest entry that
 * would 404 on a visitor's phone mid-walk.
 *
 * Relative imports, not `@/` — this runs in bare Node. See `simulate-walk.ts`.
 */
import * as crypto from "crypto";
import * as fs from "fs";
import * as path from "path";

import { routes } from "../data/routes";
import { audioPath } from "../lib/assets/audioPath";
import type { Lang } from "../types/heritage";

const ROOT = process.cwd();
const DIST = path.join(ROOT, ".asset-dist");
const LANGS: Lang[] = ["vi", "en"];

interface ManifestFile {
  /** Path relative to the route's folder, in the bucket and on the device. */
  path: string;
  bytes: number;
  sha256: string;
}

interface Manifest {
  routeId: string;
  /** Changes whenever any file changes — the app re-downloads when it differs. */
  version: string;
  totalBytes: number;
  files: ManifestFile[];
}

function sha256(file: string): string {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

/** Copy into the staging folder and describe it for the manifest. */
function stage(src: string, routeId: string, rel: string): ManifestFile {
  const dest = path.join(DIST, routeId, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  return { path: rel, bytes: fs.statSync(src).size, sha256: sha256(src) };
}

fs.rmSync(DIST, { recursive: true, force: true });

const missing: string[] = [];
let grandTotal = 0;

for (const route of routes) {
  if (route.bundledOnly) continue;
  const files: ManifestFile[] = [];

  const hero = path.join(ROOT, "assets", "images", "routes", `${route.id}.jpg`);
  if (fs.existsSync(hero)) files.push(stage(hero, route.id, "hero.jpg"));
  else missing.push(`${route.id} hero`);

  for (const stop of route.stops) {
    const slug = stop.id.slice(route.id.length + 1);

    const photo = path.join(ROOT, "assets", "images", "stops", route.id, `${slug}.jpg`);
    if (fs.existsSync(photo)) files.push(stage(photo, route.id, `photos/${slug}.jpg`));
    else missing.push(`${stop.id} photo`);

    // Audio is genuinely optional — a stop with no recording is narrated by
    // device text-to-speech, so its absence is not a defect to report.
    for (const lang of LANGS) {
      const audio = path.join(ROOT, "assets", "audio", route.id, `${slug}.${lang}.mp3`);
      if (fs.existsSync(audio)) files.push(stage(audio, route.id, audioPath(slug, lang)));
    }
  }

  const totalBytes = files.reduce((sum, f) => sum + f.bytes, 0);
  const version = crypto
    .createHash("sha256")
    .update(files.map((f) => `${f.path}:${f.sha256}`).join("\n"))
    .digest("hex")
    .slice(0, 16);

  const manifest: Manifest = { routeId: route.id, version, totalBytes, files };
  // `stage` is what normally creates this folder, so a route with no media at
  // all never had one — and writing the manifest into it threw ENOENT, killing
  // the run before the "missing" report below could name what was absent. The
  // one case that most needed the report was the one case that crashed.
  fs.mkdirSync(path.join(DIST, route.id), { recursive: true });
  fs.writeFileSync(
    path.join(DIST, route.id, "manifest.json"),
    JSON.stringify(manifest, null, 2),
    "utf8"
  );

  grandTotal += totalBytes;
  console.log(
    `  ${route.id.padEnd(16)} ${String(files.length).padStart(2)} files  ` +
      `${(totalBytes / 1048576).toFixed(1)} MB  v${version}`
  );
}

console.log(`\nStaged ${(grandTotal / 1048576).toFixed(1)} MB into .asset-dist/`);

if (missing.length) {
  console.log(`\nMissing (would 404 on device):\n  ${missing.join("\n  ")}`);
  process.exit(1);
}
