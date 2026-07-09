import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";

/**
 * Hands the shared agent bearer (INTERNAL_API_SECRET) to the signed-in owner's
 * own browser, which forwards it to the eve routes (see
 * app/_components/agent-chat.tsx). Gated by the Better Auth session: a request
 * without a valid session gets 401 and no token.
 *
 * This ties "signed in via Better Auth" -> "can reach the agent", which is the
 * right model for a single-user private tool. The eve channel's session auth fn
 * accepts a request only when its bearer equals INTERNAL_API_SECRET.
 */
export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    return NextResponse.json(
      { error: "unauthenticated" },
      { status: 401, headers: { "cache-control": "no-store" } },
    );
  }

  const token = process.env.INTERNAL_API_SECRET;
  if (!token) {
    return NextResponse.json(
      { error: "server_misconfigured" },
      { status: 500, headers: { "cache-control": "no-store" } },
    );
  }

  return NextResponse.json({ token }, { headers: { "cache-control": "no-store" } });
}
