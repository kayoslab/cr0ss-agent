"use client";

import { createAuthClient } from "better-auth/react";

/**
 * Browser-side Better Auth client. Same-origin, so no baseURL is needed:
 * requests hit /api/auth/* which the [...all] route handler mounts.
 */
export const authClient = createAuthClient();

export const { signIn, signUp, signOut, useSession } = authClient;
