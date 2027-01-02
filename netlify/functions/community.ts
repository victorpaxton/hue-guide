import { getStop } from "../../lib/content";
import { transaction } from "../../server/db";
import { gallery, updateRecord } from "../../server/progress";
import { authenticate, failure, Problem, readBody, response } from "../../server/session";

export const config = {
  path: "/api/community",
  rateLimit: { windowLimit: 900, windowSize: 60, aggregateBy: ["ip"] },
};

export default async function community(request: Request) {
  try {
    const { id } = await authenticate(request);
    const body = await readBody(request, 128000);
    const { action, story } = body;
    if (action === "gallery") {
      if (typeof story !== "string" || !getStop(story)) throw new Problem(400);
      return response(await transaction((db) => gallery(db, story)));
    }
    return response(await transaction((db) => updateRecord(db, id, body)));
  } catch (error) {
    return failure(error);
  }
}
