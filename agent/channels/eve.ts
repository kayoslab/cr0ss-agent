import { timingSafeEqual } from "node:crypto";
import { type AuthFn, extractBearerToken, localDev, vercelOidc } from "eve/channels/auth";
import { eveChannel } from "eve/channels/eve";

/**
 * Route auth for the agent's HTTP + web-chat routes.
 *
 * Single-user model: the owner signs in with Better Auth (email + password) in
 * the Next app, and the authenticated chat page fetches a bearer from the
 * session-gated `/api/agent-token` route (which returns INTERNAL_API_SECRET only
 * to a valid session) and attaches it to every eve request. This authenticator
 * accepts a request only when its bearer equals INTERNAL_API_SECRET, mapping the
 * signed-in owner to a single stable "owner" principal.
 *
 * `GET /eve/v1/health` stays public (it skips the auth walk entirely).
 */
function ownerSession(): AuthFn<Request> {
  return (request) => {
    const secret = process.env.INTERNAL_API_SECRET;
    if (!secret) return null; // not configured → skip (walk ends in 401)

    const token = extractBearerToken(request.headers.get("authorization"));
    if (!token) return null; // no bearer → fall through

    // Constant-time comparison so a mismatch can't leak the secret via timing.
    const a = Buffer.from(token);
    const b = Buffer.from(secret);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

    return {
      authenticator: "owner",
      principalType: "user",
      principalId: "owner",
      attributes: {},
    };
  };
}

export default eveChannel({
  // Ordered walk: the signed-in owner first, then Vercel-internal callers, then
  // localhost dev. localDev() must stay last.
  auth: [ownerSession(), vercelOidc(), localDev()],
});
