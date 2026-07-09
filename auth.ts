import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db, schema } from "@/db";

const baseURL = process.env.BETTER_AUTH_URL?.trim();

/**
 * Single-user email + password auth, backed by libSQL/SQLite via the drizzle
 * adapter. Sign-up is disabled unless ALLOW_SIGNUP === "true" so the app stays a
 * private one-owner tool: flip ALLOW_SIGNUP on once to bootstrap the owner
 * account on a fresh database, then turn it off (and redeploy) to re-lock.
 */
export const auth = betterAuth({
  baseURL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: baseURL ? [baseURL] : undefined,
  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema,
  }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: process.env.ALLOW_SIGNUP !== "true",
  },
});
