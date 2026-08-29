/**
 * Upload everything staged in `.asset-dist/` to Cloudinary, at paths that match
 * what the app asks for.
 *
 *   npm run build-manifest && npm run upload-assets
 *
 * Written as a script rather than done by hand in the Media Library because the
 * paths have to be exact — the app builds URLs from the manifest, so a stray
 * random suffix or a flattened folder is a 404 on a visitor's phone — and
 * because every content edit means re-uploading that stop.
 *
 * Credentials come from `.env` (gitignored) and are NOT `EXPO_PUBLIC_`: the API
 * secret must never reach the app bundle.
 *
 *   CLOUDINARY_URL=cloudinary://<api_key>:<api_secret>@<cloud_name>
 *   CLOUDINARY_FOLDER=ai-cultural      # optional prefix
 *
 * or the three values separately as CLOUDINARY_CLOUD_NAME / _API_KEY /
 * _API_SECRET, which take precedence if both are present.
 *
 * Uses only Node built-ins — no SDK — so nothing is added to the project for a
 * job this small.
 */
import * as crypto from "crypto";
import * as fs from "fs";
import * as path from "path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, ".asset-dist");

/** Minimal `.env` reader; the compiled script runs in bare Node. */
function loadEnv(): void {
  const file = path.join(ROOT, ".env");
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const match = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
    }
  }
}

/**
 * Cloudinary splits delivery by resource type and MP3 counts as video. `raw`
 * keeps its extension in the public id; image and video drop it, because the
 * delivery URL re-appends the stored format.
 */
function resourceType(file: string): "image" | "video" | "raw" {
  if (file.endsWith(".mp3")) return "video";
  if (file.endsWith(".jpg")) return "image";
  return "raw";
}

function publicId(relative: string, kind: string, folder: string): string {
  const withFolder = folder ? `${folder}/${relative}` : relative;
  if (kind === "raw") return withFolder;
  return withFolder.replace(/\.[^./]+$/, "");
}

function sign(params: Record<string, string>, secret: string): string {
  const canonical = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return crypto.createHash("sha1").update(canonical + secret).digest("hex");
}

function walk(dir: string, base = dir): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full, base) : [path.relative(base, full)];
  });
}

async function main(): Promise<void> {
  loadEnv();

  // Cloudinary's dashboard hands you one CLOUDINARY_URL line containing all
  // three values, so accept that as well as the separate variables rather than
  // making someone split it by hand and mistype a secret.
  const url = process.env.CLOUDINARY_URL;
  const parsed = url ? /^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/.exec(url.trim()) : null;

  const cloud = process.env.CLOUDINARY_CLOUD_NAME ?? parsed?.[3];
  const key = process.env.CLOUDINARY_API_KEY ?? parsed?.[1];
  const secret = process.env.CLOUDINARY_API_SECRET ?? parsed?.[2];
  const folder = (process.env.CLOUDINARY_FOLDER ?? "").replace(/^\/+|\/+$/g, "");

  if (!cloud || !key || !secret) {
    console.error(
      "Missing credentials. Add either to .env:\n" +
        "  CLOUDINARY_URL=cloudinary://<api_key>:<api_secret>@<cloud_name>\n" +
        "or the three separately:\n" +
        "  CLOUDINARY_CLOUD_NAME=\n  CLOUDINARY_API_KEY=\n  CLOUDINARY_API_SECRET=\n" +
        "Both are on the Cloudinary dashboard under API Keys."
    );
    process.exit(1);
  }
  if (!fs.existsSync(DIST)) {
    console.error("No .asset-dist/ — run `npm run build-manifest` first.");
    process.exit(1);
  }

  const files = walk(DIST).map((f) => f.split(path.sep).join("/")).sort();
  let uploaded = 0;

  for (const relative of files) {
    const kind = resourceType(relative);
    const id = publicId(relative, kind, folder);
    const timestamp = String(Math.floor(Date.now() / 1000));

    // `unique_filename=false` is the important one: without it Cloudinary
    // appends a random suffix and every path in the manifest stops resolving.
    const params: Record<string, string> = {
      invalidate: "true",
      overwrite: "true",
      public_id: id,
      timestamp,
      unique_filename: "false",
    };

    const form = new FormData();
    for (const [k, v] of Object.entries(params)) form.append(k, v);
    form.append("api_key", key);
    form.append("signature", sign(params, secret));
    form.append(
      "file",
      new Blob([new Uint8Array(fs.readFileSync(path.join(DIST, relative)))]),
      path.basename(relative)
    );

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloud}/${kind}/upload`,
      { method: "POST", body: form }
    );

    if (!response.ok) {
      console.error(`  FAIL ${relative}\n       ${response.status} ${await response.text()}`);
      process.exit(1);
    }

    uploaded += 1;
    console.log(`  ${String(uploaded).padStart(2)}/${files.length}  ${kind.padEnd(5)} ${id}`);
  }

  const base = `https://res.cloudinary.com/${cloud}/{kind}/upload${folder ? `/${folder}` : ""}`;
  console.log(`\nUploaded ${uploaded} files.\n\nPut this in .env:\n  EXPO_PUBLIC_ASSET_BASE_URL=${base}\n`);
}

void main();
