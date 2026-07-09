import { getSessionCookie } from "better-auth/cookies";
import { type NextRequest, NextResponse } from "next/server";

/**
 * Guards the app pages: visitors without a Better Auth session cookie are
 * redirected to /login. This is a fast, optimistic cookie check (no DB round
 * trip) — the real session is validated by the server components / API routes.
 *
 * The matcher excludes the eve routes (`/eve/*`, `/.well-known/*`), Next
 * internals, and the auth API so sign-in and the agent transport are never
 * blocked here.
 */
export default function proxy(req: NextRequest) {
  const sessionCookie = getSessionCookie(req);
  if (!sessionCookie && req.nextUrl.pathname !== "/login") {
    return NextResponse.redirect(new URL("/login", req.nextUrl.origin));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|eve|.well-known|favicon.ico).*)"],
};
