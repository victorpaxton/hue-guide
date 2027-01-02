import sharp from "sharp";

import { transaction } from "../../server/db";
import { authenticate, failure, Problem, readBody, response } from "../../server/session";

export const config = {
  path: "/api/activities",
  rateLimit: { windowLimit: 180, windowSize: 60, aggregateBy: ["ip"] },
};

async function photograph(value: unknown) {
  if (typeof value !== "string" || !value.startsWith("data:image/jpeg;base64,")) throw new Problem(400);
  const bytes = Buffer.from(value.slice(23), "base64");
  if (bytes[0] !== 255 || bytes[1] !== 216) throw new Problem(400);
  // Strip metadata and bound both storage and the size of a feed page.
  const image = await sharp(bytes, { limitInputPixels: 16000000, failOn: "warning" })
    .rotate()
    .resize(1280, 1280, { fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 80 })
    .toBuffer()
    .catch(() => {
      throw new Problem(400);
    });
  if (image.length <= 300000) return image;
  // Detailed photos can grow when re-encoded. Downsize before rejecting the batch.
  const compact = await sharp(image)
    .resize(960, 960, { fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 65 })
    .toBuffer();
  if (compact.length > 300000) throw new Problem(413);
  return compact;
}

export default async function activities(request: Request) {
  try {
    if (request.method !== "POST") throw new Problem(405);
    const { id } = await authenticate(request);
    // 10 x 300 KB plus base64 and JSON, below the buffered function limit.
    const body = await readBody(request, 4100000);
    const editing = body.action === "edit";
    if (editing || body.action === "delete" || body.action === "gallery") {
      if (typeof body.id !== "string" || !/^\d{1,18}$/.test(body.id)) throw new Problem(400);
      if (body.action !== "gallery" && !Number.isSafeInteger(body.revision)) throw new Problem(400);
    }
    if (body.action === "delete") {
      const removed = await transaction((db) =>
        db.query(
          `DELETE FROM hue.activities WHERE id=$1 AND author_id=$2 AND revision=$3
           AND EXISTS (SELECT 1 FROM hue.members WHERE id=$2 AND role='TEACHER')`,
          [body.id, id, body.revision],
        ),
      );
      if (!removed.rowCount) throw new Problem(409);
      return response({ ok: true });
    }
    if (body.action === "gallery") {
      const result = await transaction((db) =>
        db.query<{ extra_photos: Buffer[] }>("SELECT extra_photos FROM hue.activities WHERE id=$1", [
          body.id,
        ]),
      );
      if (!result.rowCount) throw new Problem(404);
      return response({
        images: result.rows[0].extra_photos.map(
          (photo) => "data:image/jpeg;base64," + photo.toString("base64"),
        ),
      });
    }
    if (body.action === "publish" || editing) {
      if (typeof body.text !== "string" || !body.text.trim() || body.text.length > 4000)
        throw new Problem(400);
      if (typeof body.headline !== "string" || !body.headline.trim() || body.headline.length > 160)
        throw new Problem(400);
      if (!Array.isArray(body.images) || body.images.length > 10) throw new Problem(400);
      const headline = body.headline.trim();
      const text = body.text.trim();
      const teacher = await transaction((db) =>
        db.query("SELECT 1 FROM hue.members WHERE id=$1 AND role='TEACHER'", [id]),
      );
      if (!teacher.rowCount) throw new Problem(403);
      if (editing) {
        // Existing pictures are referenced by index, not uploaded and compressed again.
        const current = await transaction((db) =>
          db.query<{ photo: Buffer | null; extra_photos: Buffer[] }>(
            "SELECT photo, extra_photos FROM hue.activities WHERE id=$1 AND author_id=$2 AND revision=$3",
            [body.id, id, body.revision],
          ),
        );
        if (!current.rowCount) throw new Problem(409);
        const { photo, extra_photos } = current.rows[0];
        const originals = photo ? [photo, ...extra_photos] : [];
        const photos: Buffer[] = [];
        for (const image of body.images) {
          if (typeof image === "number") {
            if (!Number.isInteger(image) || !originals[image]) throw new Problem(400);
            photos.push(originals[image]);
          } else photos.push(await photograph(image));
        }
        const updated = await transaction((db) =>
          db.query(
            `UPDATE hue.activities SET body=$4, headline=$5, photo=$6, extra_photos=$7::bytea[], revision=revision+1
             WHERE id=$1 AND author_id=$2 AND revision=$3
             AND EXISTS (SELECT 1 FROM hue.members WHERE id=$2 AND role='TEACHER')`,
            [body.id, id, body.revision, text, headline, photos[0] ?? null, photos.slice(1)],
          ),
        );
        if (!updated.rowCount) throw new Problem(409);
        return response({ ok: true });
      }
      const photos: Buffer[] = [];
      for (const image of body.images) photos.push(await photograph(image));
      // Recheck membership at insertion, including after image processing.
      const inserted = await transaction((db) =>
        db.query(
          `INSERT INTO hue.activities(author_id,author,body,headline,photo,extra_photos)
         SELECT id,btrim(nickname),$2,$3,$4,$5::bytea[] FROM hue.members WHERE id=$1 AND role='TEACHER'`,
          [id, text, headline, photos[0] ?? null, photos.slice(1)],
        ),
      );
      if (!inserted.rowCount) throw new Problem(403);
      return response({ ok: true }, 201);
    }
    const before = body.before;
    if (
      body.action !== "list" ||
      (before !== undefined && (typeof before !== "string" || !/^\d{1,18}$/.test(before)))
    )
      throw new Problem(400);
    return response(
      await transaction(async (db) => {
        const teacher = await db.query("SELECT 1 FROM hue.members WHERE id=$1 AND role='TEACHER'", [id]);
        const { rows } = await db.query<{
          id: string;
          author: string;
          owned: boolean;
          revision: number;
          headline: string | null;
          extra: number;
          text: string;
          date: Date;
          photo: Buffer | null;
        }>(
          `SELECT id, author, author_id=$2 AS owned, revision, headline, body AS text, published_at AS date, photo, cardinality(extra_photos) AS extra FROM hue.activities
         WHERE ($1::bigint IS NULL OR id < $1) ORDER BY id DESC LIMIT 5`,
          [before ?? null, id],
        );
        return {
          teacher: !!teacher.rowCount,
          more: rows.length > 4,
          posts: rows.slice(0, 4).map(({ photo, ...post }) => ({
            ...post,
            image: photo ? "data:image/jpeg;base64," + photo.toString("base64") : undefined,
          })),
        };
      }),
    );
  } catch (error) {
    return failure(error);
  }
}
