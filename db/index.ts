import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

/**
 * libSQL connection for the Better Auth store.
 *
 * - Production (Vercel / any serverless host): a hosted libSQL database is
 *   required — set TURSO_DATABASE_URL (+ TURSO_AUTH_TOKEN). A local file cannot
 *   be created on the read-only serverless filesystem.
 * - Local dev: with TURSO_* unset, falls back to a local SQLite file at
 *   file:.data/auth.db (created on first use).
 */
const url = process.env.TURSO_DATABASE_URL ?? "file:.data/auth.db";
const authToken = process.env.TURSO_AUTH_TOKEN;

const client = createClient(authToken ? { url, authToken } : { url });

export const db = drizzle(client, { schema });
export { schema };
