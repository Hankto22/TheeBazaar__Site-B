import { Hono } from "hono";
import { prisma, adminAuth } from "../app.js";
const notifications = new Hono();
// GET /api/notifications – public/user feed
notifications.get("/", async (c) => {
    // if you have auth, you can filter per-user
    // const userId = c.get("userId") ...
    const list = await prisma.notification.findMany({
        orderBy: { createdAt: "desc" },
        take: 50,
    });
    return c.json(list);
});
// POST /api/notifications – admin broadcast
notifications.post("/", adminAuth, async (c) => {
    try {
        const body = await c.req.json();
        const created = await prisma.notification.create({
            data: {
                title: body.title,
                message: body.message,
                target: body.target ?? "ALL",
                // senderId: adminUserId (when auth in place)
            },
        });
        return c.json(created, 201);
    }
    catch (error) {
        console.error("Notification creation error:", error);
        return c.json({ error: "Internal server error" }, 500);
    }
});
export default notifications;
