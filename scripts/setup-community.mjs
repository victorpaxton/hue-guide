// Operator-only, additive setup. Never run on app startup or as part of a deploy.
import { readFile } from "node:fs/promises";
import { Client } from "pg";

const url = process.env.MIGRATION_DATABASE_URL;
if (!url) {
  console.error("Set MIGRATION_DATABASE_URL in the ignored local .env, not in the client or Netlify.");
  process.exit(1);
}

const db = new Client({
  connectionString: url,
  enableChannelBinding: true,
  connectionTimeoutMillis: 10000,
});
try {
  await db.connect();
  const {
    rows: [{ present }],
  } = await db.query("SELECT to_regnamespace('hue') IS NOT NULL AS present");
  if (!present) {
    const sql = await readFile(new URL("../db/001-community.sql", import.meta.url), "utf8");
    await db.query(sql);
  }
  const { rows } = await db.query(
    "SELECT tablename FROM pg_tables WHERE schemaname='hue' ORDER BY tablename",
  );
  console.log(
    present ? "Existing schema, no changes:" : "Created schema:",
    rows.map((r) => r.tablename).join(", "),
  );
  if (rows.length !== 8) throw new Error();
} catch (error) {
  console.error("Setup not confirmed. Check connection, privileges and schema.", error?.code ?? "");
  process.exitCode = 1;
} finally {
  await db.end().catch(() => undefined);
}
