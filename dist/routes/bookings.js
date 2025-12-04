import { Hono } from "hono";
import { prisma, adminAuth } from "../app.js";
const bookings = new Hono();
// POST /api/bookings – from frontend booking form
bookings.post("/", async (c) => {
    try {
        const body = await c.req.json();
        // Validate service exists
        const service = await prisma.service.findUnique({ where: { id: body.serviceId } });
        if (!service || !service.isActive) {
            return c.json({ error: "Service not found or inactive" }, 400);
        }
        // Validate pickupDate
        const pickupDate = new Date(body.pickupDate);
        if (isNaN(pickupDate.getTime())) {
            return c.json({ error: "Invalid pickup date" }, 400);
        }
        const created = await prisma.booking.create({
            data: {
                fullName: body.fullName,
                phone: body.phone,
                carModel: body.carModel,
                pickupAddress: body.pickupAddress,
                pickupDate,
                pickupTimeSlot: body.pickupTimeSlot,
                notificationMethod: body.notificationMethod,
                serviceId: body.serviceId,
                pickupRequested: body.pickupRequested,
                userId: body.userId,
            },
        });
        return c.json(created, 201);
    }
    catch (error) {
        console.error("Booking creation error:", error);
        return c.json({ error: "Internal server error" }, 500);
    }
});
// GET /api/bookings/admin – all bookings (admin)
bookings.get("/admin", adminAuth, async (c) => {
    try {
        const data = await prisma.booking.findMany({
            orderBy: { createdAt: "desc" },
            include: { service: true, user: true },
        });
        return c.json(data);
    }
    catch (error) {
        console.error("Bookings fetch error:", error);
        return c.json({ error: "Internal server error" }, 500);
    }
});
export default bookings;
