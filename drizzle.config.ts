import { defineConfig } from "drizzle-kit";

/**
 * `pnpm db:migrate` runs `drizzle-kit push`, syncing the Better Auth schema
 * (db/schema.ts) into the configured libSQL/SQLite database.
 *
 * Local dev: with TURSO_* unset, pushes into the local file .data/auth.db.
 * Production: set TURSO_DATABASE_URL (+ TURSO_AUTH_TOKEN) to target Turso.
 */
export default defineConfig({
  dialect: "turso",
  schema: "./db/schema.ts",
  out: "./db/migrations",
  dbCredentials: {
    url: process.env.TURSO_DATABASE_URL ?? "file:.data/auth.db",
    authToken: process.env.TURSO_AUTH_TOKEN,
  },
});
