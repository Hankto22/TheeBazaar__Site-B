import { Hono } from "hono";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import { PrismaClient } from "@prisma/client";

import { errorHandler } from "./middleware/errorHandler.js";
import authRouter from "./routes/auth.js";
import servicesRouter from "./routes/services.js";
import galleryRouter from "./routes/gallery.js";
import notificationsRouter from "./routes/notifications.js";
import bookingsRouter from "./routes/bookings.js";

export const prisma = new PrismaClient();

// Middleware for admin auth
export const adminAuth = async (c: any, next: any) => {
  const apiKey = c.req.header('x-api-key');
  if (apiKey !== process.env.ADMIN_API_KEY) {
    return c.json({ error: 'Unauthorized' }, 403);
  }
  await next();
};

const app = new Hono();

// middleware
app.use("*", logger());
app.use(
  "*",
  cors({
    origin: "*", // or your frontend origin
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  })
);
app.use("*", errorHandler);

// healthcheck
app.get("/health", (c) => c.json({ ok: true }));

// api routes
app.route("/api/auth", authRouter);
app.route("/api/services", servicesRouter);
app.route("/api/gallery", galleryRouter);
app.route("/api/notifications", notificationsRouter);
app.route("/api/bookings", bookingsRouter);

export default app;