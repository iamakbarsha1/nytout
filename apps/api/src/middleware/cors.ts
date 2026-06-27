import { cors } from "hono/cors";

/**
 * CORS configuration for the API server.
 * Allows the web app origins to access the API.
 */
export const corsMiddleware = cors({
  origin: [
    "http://localhost:3000", // Next.js dev server
    "http://localhost:3001", // API dev server (self)
    // TODO: Add production domains
    // "https://nytout.com",
    // "https://www.nytout.com",
  ],
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  credentials: true,
  maxAge: 86400, // 24 hours preflight cache
});
