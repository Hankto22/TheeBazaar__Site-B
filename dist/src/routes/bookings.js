import { Hono } from "hono";
import jwt from "jsonwebtoken";
import { requireUser, requireAdmin } from "../middleware/auth.js";
import { validateBody } from "../middleware/validation.js";
import { bookingSchema, bookingStatusSchema } from "../validator/index.js";
import { BookingService } from "../services/BookingService.js";
import { successResponse } from "../middleware/errorHandler.js";
const bookings = new Hono();
// GET /api/bookings – user's bookings
bookings.get("/", requireUser, async (c) => {
    const userId = c.get("userId");
    const data = await BookingService.getUserBookings(userId);
    return c.json(successResponse(data, "Bookings retrieved successfully"));
});
// POST /api/bookings – from frontend booking form
bookings.post("/", validateBody(bookingSchema), async (c) => {
    try {
        const body = c.get("validatedBody");
        // Get userId from token if authenticated
        const authHeader = c.req.header("Authorization");
        let userId;
        if (authHeader && authHeader.startsWith("Bearer ")) {
            try {
                const token = authHeader.substring(7);
                const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
                userId = decoded.userId;
            }
            catch {
                // Invalid token, ignore
            }
        }
        const bookingData = {
            ...body,
            pickupDate: new Date(body.pickupDate),
            userId,
        };
        const created = await BookingService.createBooking(bookingData);
        return c.json(successResponse(created, "Booking created successfully"), 201);
    }
    catch (error) {
        console.error("Booking creation error:", error);
        return c.json({ error: error.message || "Internal server error" }, 400);
    }
});
// GET /api/bookings/admin – all bookings (admin)
bookings.get("/admin", requireAdmin, async (c) => {
    const data = await BookingService.getAllBookings();
    return c.json(successResponse(data, "All bookings retrieved successfully"));
});
// PUT /api/bookings/:id/status – update booking status (admin)
bookings.put("/:id/status", requireAdmin, validateBody(bookingStatusSchema), async (c) => {
    const id = c.req.param("id");
    const body = c.get("validatedBody");
    const updated = await BookingService.updateBookingStatus(id, body.status);
    return c.json(successResponse(updated, "Booking status updated successfully"));
});
export default bookings;
