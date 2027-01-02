import type { PoolClient } from "pg";
import sharp from "sharp";

import { getRouteOfStop, getStop } from "../lib/content";
import type { Gallery, Passport, PhotoState } from "../types/community";
import { Problem } from "./session";

export function uuid(v: unknown): v is string {
  return typeof v === "string" && /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(v);
}

export async function lockMember(db: PoolClient, owner: string, generation: unknown, initial = false) {
  if (initial) await db.query("INSERT INTO hue.members(id) VALUES($1) ON CONFLICT DO NOTHING", [owner]);
  const {
    rows: [profile],
  } = await db.query<{ generation: string; nickname: string }>(
    "SELECT generation,nickname FROM hue.members WHERE id=$1 FOR UPDATE",
    [owner],
  );
  if (!profile || (!initial && generation !== profile.generation)) throw new Problem(409, "changed");
  return profile;
}

export async function passport(db: PoolClient, owner: string): Promise<Passport> {
  const {
    rows: [profile],
  } = await db.query<{ generation: string; nickname: string; avatarId: string | null; attempts: number }>(
    `SELECT generation,nickname,avatar_id AS "avatarId",(SELECT count(*)::int FROM hue.attempts WHERE owner_id=$1) attempts
      FROM hue.members WHERE id=$1`,
    [owner],
  );
  const { rows } = await db.query<{
    story: string;
    heard: boolean;
    visited: boolean;
    earned_at: Date | null;
    revision: string | null;
    state: PhotoState;
  }>(
    `SELECT story,listened_at IS NOT NULL heard,last_arrival IS NOT NULL visited,earned_at,revision,state
     FROM hue.progress LEFT JOIN hue.stamps USING(owner_id,story)
       LEFT JOIN hue.photos USING(owner_id,story) WHERE owner_id=$1`,
    [owner],
  );
  const book: Passport = {
    ...profile,
    stamps: {},
    listenedStopIds: [],
    visited: [],
    explored: [],
  };
  for (const row of rows) {
    book.explored.push(row.story);
    if (row.heard) book.listenedStopIds.push(row.story);
    if (row.visited) book.visited.push(row.story);
    if (row.earned_at)
      book.stamps[row.story] = {
        earnedAt: row.earned_at.toISOString(),
        ...(row.revision && { photoFile: row.revision + ".jpg", sharing: row.state }),
      };
  }
  return book;
}

export async function gallery(db: PoolClient, story: string): Promise<Gallery> {
  const {
    rows: [{ students }],
  } = await db.query<{ students: number }>(
    `SELECT count(*)::int students FROM hue.stamps s JOIN hue.members m ON s.owner_id=m.id
      WHERE s.story=$1 AND role='STUDENT'`,
    [story],
  );
  const { rows } = await db.query<{ revision: string; total: number }>(
    "SELECT revision,(count(*) OVER())::int AS total FROM hue.photos WHERE story=$1 AND state='approved' ORDER BY random() LIMIT 48",
    [story],
  );
  return { students, total: rows[0]?.total ?? 0, photos: rows.map((row) => row.revision) };
}

function grade(story: string, answers: unknown) {
  const stop = getStop(story);
  if (!stop || !Array.isArray(answers) || answers.length !== 3) throw new Problem(400);
  const seen = new Set<string>();
  let score = 0;
  for (const answer of answers as unknown[]) {
    if (!answer || typeof answer !== "object") throw new Problem(400);
    const { question, option } = answer as Record<string, unknown>;
    const q = stop.quiz.find((item) => item.id === question);
    if (
      !q ||
      seen.has(q.id) ||
      typeof option !== "number" ||
      !Number.isInteger(option) ||
      !q.options[option]
    )
      throw new Problem(400);
    seen.add(q.id);
    if (q.correctIndex === option) score++;
  }
  return score;
}

// The preceding member lock serializes concurrent devices, reset and replacement.
// A response lost after COMMIT may be replayed, but cannot create a second award.
export async function record(db: PoolClient, owner: string, event: unknown) {
  if (!event || typeof event !== "object") throw new Problem(400);
  const { id, story, kind, answers, progress, elapsed } = event as Record<string, unknown>;
  if (!uuid(id) || typeof story !== "string") throw new Problem(400);
  const stop = getStop(story);
  if (!stop) throw new Problem(400);
  const key = [owner, story, id];
  if (kind === "open" || kind === "start" || kind === "simulation" || kind === "arrival") {
    if ((kind === "simulation" || kind === "arrival") && !getRouteOfStop(story)) throw new Problem(400);
    await db.query(
      `INSERT INTO hue.progress(owner_id,story,last_arrival,simulated_at)
      VALUES($1,$2,CASE WHEN $3='arrival' THEN now() END,CASE WHEN $3='simulation' THEN now() END)
      ON CONFLICT(owner_id,story) DO UPDATE SET last_open=now(),
      last_arrival=coalesce(excluded.last_arrival,hue.progress.last_arrival),
      simulated_at=coalesce(excluded.simulated_at,hue.progress.simulated_at)`,
      [owner, story, kind],
    );
    if (kind === "start") {
      await db.query(
        "DELETE FROM hue.playbacks WHERE owner_id=$1 AND started_at<now()-interval '30 days'",
        [owner],
      );
      await db.query(
        "INSERT INTO hue.playbacks(owner_id,story,id) VALUES($1,$2,$3) ON CONFLICT DO NOTHING",
        key,
      );
    }
    return;
  }
  if (kind === "listen") {
    // Speech speed varies. Require a plausible minimum even for a very fast voice,
    // and an independently timed start. Offline starts must wait after reconnect.
    const minimum = Math.max(
      4,
      Math.floor(Math.min(...[stop.story.vi, stop.story.en].map((t) => t.split(/\s+/).length)) / 9),
    );
    if (
      typeof progress !== "number" ||
      progress < 0.9 ||
      progress > 1 ||
      typeof elapsed !== "number" ||
      elapsed < 0
    )
      throw new Problem(400);
    const {
      rows: [play],
    } = await db.query<{ seconds: number }>(
      `SELECT extract(epoch FROM now()-started_at)::float8 seconds
      FROM hue.playbacks WHERE owner_id=$1 AND story=$2 AND id=$3`,
      key,
    );
    if (!play) throw new Problem(422, "replay");
    if (play.seconds < minimum) throw new Problem(425, "waiting");
    if (elapsed + 2 < minimum) throw new Problem(422, "replay");
    await db.query(
      "UPDATE hue.progress SET listened_at=coalesce(listened_at,now()) WHERE owner_id=$1 AND story=$2",
      [owner, story],
    );
    return;
  }
  if (kind !== "quiz") throw new Problem(400);
  const score = grade(story, answers);
  const saved = await db.query(
    `INSERT INTO hue.attempts(owner_id,story,id,score)
    SELECT $1,$2,$3,$4 WHERE EXISTS(SELECT 1 FROM hue.progress WHERE owner_id=$1 AND story=$2 AND listened_at IS NOT NULL)
    ON CONFLICT DO NOTHING RETURNING score`,
    [...key, score],
  );
  if (!saved.rowCount) {
    const old = await db.query(
      "SELECT 1 FROM hue.attempts WHERE owner_id=$1 AND story=$2 AND id=$3",
      key,
    );
    if (!old.rowCount) throw new Problem(422, "replay");
    return;
  }
  if (score === 3)
    await db.query("INSERT INTO hue.stamps(owner_id,story) VALUES($1,$2) ON CONFLICT DO NOTHING", [
      owner,
      story,
    ]);
}

export async function updateRecord(db: PoolClient, owner: string, body: Record<string, unknown>) {
  const { action, generation, events, nickname, portrait } = body;
  if (action === "avatar") {
    if (!uuid(body.avatarId)) throw new Problem(400);
    const { rows } = await db.query<{ portrait: Buffer }>(
      "SELECT portrait FROM hue.members WHERE id=$1 AND avatar_id=$2",
      [owner, body.avatarId],
    );
    if (!rows.length) throw new Problem(404);
    return { uri: "data:image/jpeg;base64," + rows[0].portrait.toString("base64") };
  }
  await lockMember(db, owner, generation, action === "passport");
  if (action === "sync") {
    if (!Array.isArray(events) || events.length > 24) throw new Problem(400);
    // Commit the valid prefix even if an offline listen still needs time.
    let accepted = 0;
    for (const event of events as unknown[]) {
      try {
        await record(db, owner, event);
        accepted++;
      } catch (error) {
        if (!(error instanceof Problem)) throw error;
        return { accepted, reason: error.message, book: await passport(db, owner) };
      }
    }
    return { accepted, book: await passport(db, owner) };
  }
  if (action === "profile") {
    if (typeof nickname !== "string" || nickname.length > 32) throw new Problem(400);
    if (portrait === undefined) {
      await db.query("UPDATE hue.members SET nickname=$2 WHERE id=$1", [owner, nickname.trim()]);
    } else {
      let bytes: Buffer | null = null;
      if (portrait !== null) {
        if (typeof portrait !== "string" || !portrait.startsWith("data:image/jpeg;base64,"))
          throw new Problem(400);
        const raw = Buffer.from(portrait.slice(23), "base64");
        if (raw[0] !== 255 || raw[1] !== 216) throw new Problem(400);
        bytes = await sharp(raw, { limitInputPixels: 2000000, failOn: "warning" })
          .rotate()
          .resize(192, 192, { fit: "cover" })
          .jpeg({ quality: 85 })
          .toBuffer()
          .catch(() => { throw new Problem(400); });
      }
      await db.query(
        `UPDATE hue.members SET nickname=$2, portrait=$3,
         avatar_id=CASE WHEN $3::bytea IS NULL THEN NULL ELSE gen_random_uuid() END WHERE id=$1`,
        [owner, nickname.trim(), bytes],
      );
    }
  } else if (action === "reset") {
    await db.query("DELETE FROM hue.progress WHERE owner_id=$1", [owner]);
    await db.query("DELETE FROM hue.reports WHERE reporter=$1", [owner]);
    await db.query("UPDATE hue.members SET generation=gen_random_uuid() WHERE id=$1", [owner]);
  } else if (action !== "passport") throw new Problem(400);
  return passport(db, owner);
}
