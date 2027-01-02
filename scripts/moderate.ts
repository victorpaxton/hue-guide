// Local operator only. Previews go to a private OS temporary directory,
// never the source tree or public web assets.
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { transaction } from "../server/db";
import { cleanup, object } from "../server/photos";
import { uuid } from "../server/progress";

async function main() {
  const [action = "list", revision, consent] = process.argv.slice(2);
  if (action === "cleanup") {
    console.log("Removed:", await cleanup(100));
    return;
  }
  const result = await transaction((db) =>
    db.query<{ story: string; revision: string; state: string; consent: string; reports: number }>(`
    SELECT story,revision,state, (extract(epoch FROM consent_at)*1000000)::bigint::text consent,
      (SELECT count(*) FROM hue.reports r WHERE r.revision=p.revision) reports
    FROM hue.photos p WHERE state='pending' AND
      EXISTS(SELECT 1 FROM hue.reports r WHERE r.revision=p.revision) ORDER BY consent_at`),
  );
  if (action === "list") {
    console.table(result.rows);
    return;
  }
  const row = result.rows.find((item) => item.revision === revision);
  if (!uuid(revision) || !row) throw new Error("Not in review queue");
  if (action === "preview") {
    const image = await object("GET", revision);
    const path = join(await mkdtemp(join(tmpdir(), "hue-review-")), revision + ".jpg");
    await writeFile(path, Buffer.from(await image.arrayBuffer()), { mode: 0o600 });
    console.log("Private preview; delete immediately after review:", path, "consent:", row.consent);
    return;
  }
  if (!["restore", "reject"].includes(action) || consent !== row.consent)
    throw new Error("Supply the preview's revision and consent");
  await transaction(async (db) => {
    const args = [revision, consent, row.state];
    const { rowCount } = await db.query(
      `SELECT 1 FROM hue.photos WHERE revision=$1
      AND (extract(epoch FROM consent_at)*1000000)::bigint=$2 AND state=$3 FOR UPDATE`,
      args,
    );
    if (!rowCount) throw new Error("Review changed");
    await db.query("UPDATE hue.photos SET state=$2 WHERE revision=$1", [
      revision,
      action === "restore" ? "approved" : "rejected",
    ]);
    await db.query("DELETE FROM hue.reports WHERE revision=$1", [revision]);
  });
  console.log("Review saved.");
}

main()
  .then(() => process.exit(0))
  .catch(() => {
    console.error("Review not completed. Check configuration, revision and consent.");
    process.exit(1);
  });
