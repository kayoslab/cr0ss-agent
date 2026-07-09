import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { betterAuth } from "better-auth";
import { db, schema } from "@nuxthub/db";

const productionUrl = process.env.BETTER_AUTH_URL?.trim();

export const auth = betterAuth({
  baseURL: productionUrl,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: productionUrl ? [productionUrl] : undefined,
  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema,
  }),
  emailAndPassword: {
    enabled: true,
    // Single-user agent: registrations are blocked by default. To bootstrap
    // your account on a fresh (e.g. production) database, set ALLOW_SIGNUP=true
    // temporarily, sign up, then remove it and redeploy to re-lock.
    disableSignUp: process.env.ALLOW_SIGNUP !== "true",
  },
});
