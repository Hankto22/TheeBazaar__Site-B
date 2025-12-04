import { Hono } from "hono";
import { prisma, adminAuth } from "../app.js";
const gallery = new Hono();
// GET /api/gallery?type=BEFORE|AFTER|ONGOING
gallery.get("/", async (c) => {
    const type = c.req.query("type");
    const items = await prisma.galleryItem.findMany({
        where: type ? { type } : undefined,
        orderBy: { createdAt: "desc" },
        take: 60,
    });
    return c.json(items);
});
// POST /api/gallery – admin saves item after Cloudinary upload
gallery.post("/", adminAuth, async (c) => {
    try {
        const body = await c.req.json();
        const created = await prisma.galleryItem.create({
            data: {
                type: body.type,
                url: body.url,
                caption: body.caption,
                serviceId: body.serviceId,
                bookingId: body.bookingId,
            },
        });
        return c.json(created, 201);
    }
    catch (error) {
        console.error("Gallery item creation error:", error);
        return c.json({ error: "Internal server error" }, 500);
    }
});
export default gallery;
