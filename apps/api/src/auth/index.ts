/**
 * Better Auth server configuration.
 *
 * TODO: Configure Better Auth with:
 * - Supabase/PostgreSQL database adapter
 * - Email + password authentication
 * - Google OAuth provider
 * - Phone OTP (for Indian market)
 * - Session management (JWT or database sessions)
 * - Role-based access: user, venue_owner, admin
 *
 * Reference: https://www.better-auth.com/docs
 */

// import { betterAuth } from "better-auth";
// import { drizzleAdapter } from "better-auth/adapters/drizzle";

/**
 * Placeholder auth instance.
 * Uncomment and configure once @nytout/db is wired up.
 */
// export const auth = betterAuth({
//   database: drizzleAdapter(db, { provider: "pg" }),
//   emailAndPassword: { enabled: true },
//   socialProviders: {
//     google: {
//       clientId: process.env.GOOGLE_CLIENT_ID!,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
//     },
//   },
//   session: {
//     expiresIn: 60 * 60 * 24 * 7, // 7 days
//     updateAge: 60 * 60 * 24, // 1 day
//   },
// });

export type Auth = Record<string, unknown>; // TODO: Replace with typeof auth
