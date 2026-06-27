import type { FetchCreateContextFnOptions } from "@trpc/server/adapters/fetch";

/**
 * Session shape extracted from Better Auth.
 * TODO: Replace with actual Better Auth session type once configured.
 */
export interface Session {
  userId: string;
  email: string;
  role: "user" | "venue_owner" | "admin";
}

export interface Context {
  /**
   * The authenticated session, or null if the request is unauthenticated.
   */
  session: Session | null;

  /**
   * Database client instance.
   * TODO: Wire to Drizzle/Supabase client from @nytout/db.
   */
  db: unknown;
}

/**
 * Creates the tRPC context from the incoming fetch request.
 * Called on every tRPC request.
 */
export async function createContext(
  opts: FetchCreateContextFnOptions
): Promise<Context> {
  // TODO: Extract auth session from request headers via Better Auth
  // const session = await auth.api.getSession({ headers: opts.req.headers });

  // TODO: Initialize db client from @nytout/db
  // const db = getDb();

  return {
    session: null,
    db: null,
  };
}
