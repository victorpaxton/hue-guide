import { Pool, type PoolClient } from "pg";

let pool: Pool | undefined;

export async function transaction<T>(work: (db: PoolClient) => Promise<T>): Promise<T> {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Missing database configuration");
  if (!pool) {
    pool = new Pool({
      connectionString: url,
      enableChannelBinding: true,
      max: 3,
      connectionTimeoutMillis: 7000,
      idleTimeoutMillis: 10000,
    });
    pool.on("error", () => console.error("Idle database connection closed"));
  }
  const db = await pool.connect();
  try {
    await db.query("BEGIN");
    await db.query("SET LOCAL statement_timeout = 8000");
    const value = await work(db);
    await db.query("COMMIT");
    return value;
  } catch (error) {
    await db.query("ROLLBACK").catch(() => undefined);
    throw error;
  } finally {
    db.release();
  }
}
