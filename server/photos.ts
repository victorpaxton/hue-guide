import { randomUUID } from "node:crypto";
import { AwsClient } from "aws4fetch";
import type { PoolClient } from "pg";
import sharp from "sharp";

import { getStop } from "../lib/content";
import { transaction } from "./db";
import { lockMember, passport, uuid } from "./progress";
import { Problem } from "./session";

export async function object(method: "GET" | "PUT" | "DELETE", revision: string, jpeg?: Buffer) {
  const {
    HUE_STORAGE_ENDPOINT: endpoint,
    HUE_STORAGE_REGION: region,
    HUE_STORAGE_BUCKET: bucket,
    HUE_STORAGE_KEY: accessKeyId,
    HUE_STORAGE_SECRET: secretAccessKey,
  } = process.env;
  if (!endpoint || !bucket || !region || !accessKeyId || !secretAccessKey || !uuid(revision))
    throw new Problem(503);
  const s3 = new AwsClient({ service: "s3", region, accessKeyId, secretAccessKey, retries: 1 });
  const url =
    endpoint.replace(/\/+$/, "") + "/" + encodeURIComponent(bucket) + "/postcards/" + revision + ".jpg";
  const result = await s3.fetch(url, {
    method,
    signal: AbortSignal.timeout(9000),
    redirect: "error",
    ...(jpeg && { body: new Uint8Array(jpeg), headers: { "Content-Type": "image/jpeg" } }),
  });
  if (!result.ok && !(method === "DELETE" && result.status === 404)) throw new Problem(503, "storage");
  return result;
}

async function allowed(db: PoolClient, owner: string, story: string, expected: string | null) {
  const {
    rows: [stamp],
  } = await db.query<{ revision: string | null }>(
    `SELECT revision FROM hue.stamps
    LEFT JOIN hue.photos USING(owner_id,story) WHERE owner_id=$1 AND story=$2`,
    [owner, story],
  );
  if (!stamp) throw new Problem(403);
  if (stamp.revision !== expected) throw new Problem(409, "changed");
}

function requireInstantConsent(consent: unknown) {
  if (consent !== "instant") throw new Problem(409, "consent_required");
}

export async function upload(request: Request, owner: string) {
  const story = request.headers.get("x-hue-story");
  const generation = request.headers.get("x-hue-generation");
  const expected = request.headers.get("x-hue-previous");
  // Consent is specific to this capture. Never carry it over from a replaced photo.
  const consent = request.headers.get("x-hue-consent");
  if (consent !== null) requireInstantConsent(consent);
  const state = consent === null ? "private" : "approved";
  if (!story || !getStop(story) || !uuid(generation)) throw new Problem(400);
  await transaction((db) => allowed(db, owner, story, expected));
  const max = 3 * 1024 * 1024;
  if (Number(request.headers.get("content-length")) > max) throw new Problem(413);
  const raw = Buffer.from(await request.arrayBuffer());
  if (raw.length > max || raw[0] !== 255 || raw[1] !== 216 || raw[2] !== 255) throw new Problem(400);
  // Decode rather than trusting the MIME header. Sharp strips EXIF including GPS.
  const jpeg = await sharp(raw, { limitInputPixels: 16000000, failOn: "warning" })
    .rotate()
    .resize(1280, 1280, { fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 82 })
    .toBuffer()
    .catch(() => {
      throw new Problem(400);
    });
  const revision = randomUUID();
  await object("PUT", revision, jpeg);
  try {
    return await transaction(async (db) => {
      await lockMember(db, owner, generation);
      await allowed(db, owner, story, expected);
      await db.query("DELETE FROM hue.photos WHERE owner_id=$1 AND story=$2", [owner, story]);
      await db.query(
        `INSERT INTO hue.photos(owner_id, story, revision, state, consent_at)
         VALUES ($1, $2, $3, $4, CASE WHEN $5 THEN now() END)`,
        [owner, story, revision, state, state !== "private"],
      );
      return passport(db, owner);
    });
  } catch (error) {
    // A second device may have replaced this image in the meantime. Never
    // discard a committed image if the database connection failed at commit.
    await transaction((db) =>
      db.query(
        `INSERT INTO hue.retired SELECT $1::uuid
      WHERE NOT EXISTS (SELECT 1 FROM hue.photos WHERE revision=$1) ON CONFLICT DO NOTHING`,
        [revision],
      ),
    ).catch(() => undefined);
    throw error;
  }
}

export async function readPhoto(owner: string, revision: unknown) {
  if (!uuid(revision)) throw new Problem(400);
  const { rowCount } = await transaction((db) =>
    db.query(
      `SELECT 1 FROM hue.photos WHERE revision=$1
    AND (owner_id=$2 OR state='approved')`,
      [revision, owner],
    ),
  );
  if (!rowCount) throw new Problem(404);
  const file = await object("GET", revision);
  return new Response(file.body, {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function updatePhoto(db: PoolClient, owner: string, body: Record<string, unknown>) {
  const { action, revision, generation } = body;
  if (!uuid(revision)) throw new Problem(400);
  await lockMember(db, owner, generation);
  if (action === "report") {
    // Immediately remove the reported revision from both the gallery and direct reads.
    await db.query(
      `WITH hidden AS (
        UPDATE hue.photos SET state='pending'
        WHERE revision=$1 AND state='approved' AND owner_id<>$2 RETURNING revision
      )
      INSERT INTO hue.reports(revision,reporter) SELECT revision,$2 FROM hidden
      ON CONFLICT DO NOTHING`,
      [revision, owner],
    );
    return { ok: true };
  }
  if (action === "share") requireInstantConsent(body.consent);
  const args = [owner, revision];
  const result =
    action === "remove"
      ? await db.query("DELETE FROM hue.photos WHERE owner_id=$1 AND revision=$2", args)
      : action === "withdraw"
        ? await db.query(
            "UPDATE hue.photos SET state='private',consent_at=null WHERE owner_id=$1 AND revision=$2",
            args,
          )
        : action === "share"
          ? await db.query(
              `UPDATE hue.photos SET state='approved', consent_at=now()
               WHERE owner_id=$1 AND revision=$2 AND state='private'
               AND NOT EXISTS (SELECT 1 FROM hue.reports WHERE revision=$2)`,
              args,
            )
          : null;
  if (!result?.rowCount) throw new Problem(409, "changed");
  return passport(db, owner);
}

export async function cleanup(limit = 2) {
  const rows = await transaction((db) =>
    db.query<{ revision: string }>("SELECT revision FROM hue.retired LIMIT $1", [limit]),
  );
  for (const { revision } of rows.rows) {
    await object("DELETE", revision);
    await transaction((db) => db.query("DELETE FROM hue.retired WHERE revision=$1", [revision]));
  }
  return rows.rowCount;
}
