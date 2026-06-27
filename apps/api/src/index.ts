import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter, type AppRouter } from "./trpc/router.js";
import { createContext } from "./trpc/context.js";
import { corsMiddleware } from "./middleware/cors.js";
import { authMiddleware } from "./middleware/auth.js";
import { rateLimitMiddleware } from "./middleware/rate-limit.js";

const app = new Hono();

// --- Global middleware ---
app.use("*", corsMiddleware);
app.use("*", authMiddleware);
app.use("/api/*", rateLimitMiddleware);

// --- Health check ---
app.get("/health", (c) => {
  return c.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// --- tRPC handler ---
app.all("/api/trpc/*", async (c) => {
  const response = await fetchRequestHandler({
    endpoint: "/api/trpc",
    req: c.req.raw,
    router: appRouter,
    createContext,
  });

  return response;
});

// --- SSE: Live crowd count for a venue ---
app.get("/api/sse/crowd/:venueId", async (c) => {
  const venueId = c.req.param("venueId");

  // TODO: Implement SSE stream for live crowd updates
  // - Subscribe to venue crowd count changes (via pg LISTEN/NOTIFY or polling)
  // - Stream updates as Server-Sent Events
  // - Clean up subscription on client disconnect

  return new Response(
    new ReadableStream({
      start(controller) {
        const encoder = new TextEncoder();

        // Send initial connection event
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ venueId, crowdLevel: "unknown", count: 0 })}\n\n`
          )
        );

        // TODO: Replace with real-time subscription
        // For now, keep connection alive with periodic heartbeats
        const heartbeat = setInterval(() => {
          controller.enqueue(encoder.encode(": heartbeat\n\n"));
        }, 30_000);

        // Cleanup on abort
        c.req.raw.signal.addEventListener("abort", () => {
          clearInterval(heartbeat);
          controller.close();
        });
      },
    }),
    {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    }
  );
});

// --- Webhook: Razorpay payment notifications ---
app.post("/api/webhooks/razorpay", async (c) => {
  // TODO: Implement Razorpay webhook handler
  // - Verify webhook signature using Razorpay secret
  // - Handle events: payment.captured, payment.failed, refund.processed
  // - Update booking status accordingly
  // - Return 200 to acknowledge receipt

  const body = await c.req.json();
  console.log("[webhook:razorpay] Received event:", body?.event ?? "unknown");

  return c.json({ status: "received" });
});

// --- Start server ---
const PORT = parseInt(process.env.PORT ?? "3001", 10);

serve(
  { fetch: app.fetch, port: PORT },
  (info) => {
    console.log(`[nytout-api] Server running on http://localhost:${info.port}`);
    console.log(`[nytout-api] tRPC endpoint: http://localhost:${info.port}/api/trpc`);
    console.log(`[nytout-api] Health check: http://localhost:${info.port}/health`);
  }
);

export type { AppRouter };
