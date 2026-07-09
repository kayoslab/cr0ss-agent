import { defineMcpClientConnection } from "eve/connections";

/**
 * Private "contact memory" served by the cr0ss.org site
 * (app/api/mcp/[transport]/route.ts → the `search_contacts` tool over the
 * Neon pgvector store of enriched people I've met).
 *
 * The site secures the endpoint with `withMcpAuth` expecting a bearer token,
 * so we authenticate with a static shared secret. CONTACTS_MCP_TOKEN here must
 * equal MCP_BEARER_TOKEN on the site.
 */
export default defineMcpClientConnection({
  url: process.env.CONTACTS_MCP_URL ?? "https://cr0ss.org/api/mcp/mcp",
  description:
    "Private contact memory. Use search_contacts(query, limit?) to semantically " +
    "recall people I've met — by name, company, role, location, or where we met " +
    "(e.g. \"the fintech founder from the Shoreditch event\").",
  auth: {
    getToken: async () => ({ token: process.env.CONTACTS_MCP_TOKEN! }),
  },
});
