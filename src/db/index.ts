import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL?.trim();

let pool: Pool | null = null;
let db: ReturnType<typeof drizzle> | null = null;

if (databaseUrl) {
  try {
    pool = new Pool({
      connectionString: databaseUrl,
    });

    db = drizzle(pool);
  } catch {
    pool = null;
    db = null;
  }
}

export const isDatabaseConfigured = Boolean(databaseUrl && pool && db);

export function getDatabaseStatus() {
  if (!isDatabaseConfigured) {
    return { status: "database unavailable" as const };
  }

  return { status: "ok" as const };
}

export { pool, db };