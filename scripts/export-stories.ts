/**
 * Dump each stop's narration to its own text file, ready to paste into a TTS
 * tool one stop at a time.
 *
 *   npm run export-stories            # every route, Vietnamese
 *   npm run export-stories -- en      # every route, English
 *   npm run export-stories -- vi dai-noi-hue
 *
 * Output lands in `.audio-src/` (gitignored). One file per stop rather than one
 * per route, because `stopAudio` is keyed by stop id and arrival is
 * order-independent — a single combined recording would need per-stop offsets
 * the player does not have.
 *
 * Relative imports, not `@/` — this runs in bare Node, which has no alias
 * resolution. See `scripts/simulate-walk.ts`.
 */
import * as fs from "fs";
import * as path from "path";

import { routes } from "../data/routes";
import type { Lang } from "../types/heritage";

// `process.cwd()`, not `__dirname`: the compiled copy of this file lives in
// `.scripts-build/scripts/`, so a relative walk up from __dirname lands inside
// the build directory rather than the repo. npm always runs scripts from the
// package root, which is what we want here.
const OUT_ROOT = path.join(process.cwd(), ".audio-src");

const argv = process.argv.slice(2);
const lang: Lang = argv[0] === "en" ? "en" : "vi";
const onlyRoute = argv[1];

/** Longest single request most free TTS tiers allow before they truncate. */
const TYPICAL_REQUEST_CAP = 1000;

let written = 0;
const registryLines: string[] = [];
const overCap: string[] = [];

for (const route of routes) {
  if (onlyRoute && route.id !== onlyRoute) continue;

  const dir = path.join(OUT_ROOT, route.id);
  fs.mkdirSync(dir, { recursive: true });

  for (const stop of route.stops) {
    const slug = stop.id.slice(route.id.length + 1);
    const text = stop.story[lang];
    const file = path.join(dir, `${String(stop.order).padStart(2, "0")}-${slug}.${lang}.txt`);

    fs.writeFileSync(file, text, "utf8");
    written++;

    if (text.length > TYPICAL_REQUEST_CAP) overCap.push(`${stop.id} (${text.length})`);

    registryLines.push(
      `  "${stop.id}": { ${lang}: require("@/assets/audio/${slug}.${lang}.mp3") },`
    );

    console.log(
      `  ${String(stop.order).padStart(2)}. ${slug.padEnd(22)} ${String(text.length).padStart(5)} chars`
    );
  }
}

console.log(`\n${written} file(s) written to .audio-src/`);

if (overCap.length) {
  console.log(
    `\nOver ${TYPICAL_REQUEST_CAP} chars — may need splitting if your TTS caps per request:\n  ` +
      overCap.join("\n  ")
  );
}

console.log(
  `\nOnce the MP3s are in assets/audio/, paste these into stopAudio in constants/images.ts:\n`
);
console.log(registryLines.join("\n"));
