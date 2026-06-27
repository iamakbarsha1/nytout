import type { FetchCreateContextFnOptions } from "@trpc/server/adapters/fetch";
import type { Database } from "@nytout/db";
import { getDb } from "../lib/db.js";

export interface Session {
  userId: string;
  email: string;
  role: "user" | "venue_owner" | "admin";
}

export interface Context {
  session: Session | null;
  db: Database;
}

export async function createContext(
  _opts: FetchCreateContextFnOptions
): Promise<Context> {
  // TODO: Extract auth session from request headers via Better Auth
  // const session = await auth.api.getSession({ headers: _opts.req.headers });

  return {
    session: null,
    db: getDb(),
  };
}
