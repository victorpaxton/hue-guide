import { transaction } from "../../server/db";
import { cleanup, readPhoto, updatePhoto, upload } from "../../server/photos";
import { authenticate, failure, Problem, readBody, response } from "../../server/session";

export const config = {
  path: "/api/souvenir",
  rateLimit: { windowLimit: 600, windowSize: 60, aggregateBy: ["ip"] },
};

export default async function souvenir(request: Request) {
  try {
    if (request.method !== "POST") throw new Problem(405);
    const { id } = await authenticate(request);
    if (request.headers.get("content-type") === "image/jpeg") {
      const book = await upload(request, id);
      await cleanup(1).catch(() => undefined);
      return response(book);
    }
    const body = await readBody(request);
    if (body.action === "read") return await readPhoto(id, body.revision);
    const result = await transaction((db) => updatePhoto(db, id, body));
    if (body.action === "remove") await cleanup(1).catch(() => undefined);
    return response(result);
  } catch (error) {
    return failure(error);
  }
}
