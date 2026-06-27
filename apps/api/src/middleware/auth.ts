import type { MiddlewareHandler } from "hono";

/**
 * Hono middleware for authentication.
 * Extracts the session from the request and attaches it to the context.
 *
 * TODO: Integrate with Better Auth session validation.
 * - Parse Authorization header or session cookie
 * - Validate against Better Auth
 * - Attach session to Hono context for downstream handlers
 */
export const authMiddleware: MiddlewareHandler = async (c, next) => {
  // TODO: Extract and validate session
  // const sessionToken = c.req.header("Authorization")?.replace("Bearer ", "");
  // if (sessionToken) {
  //   const session = await auth.api.getSession({ headers: c.req.raw.headers });
  //   c.set("session", session);
  // }

  await next();
};
