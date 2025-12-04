import { prisma } from "../app.js";
import { sendBookingConfirmation } from "../mailer/index.js";
import { AppError } from "../middleware/errorHandler.js";
export class BookingService {
    static async createBooking(bookingData) {
        // Validate service exists and is active
        const service = await prisma.service.findUnique({
            where: { id: bookingData.serviceId }
        });
        if (!service || !service.isActive) {
            throw new AppError(400, "Service not found or inactive");
        }
        // Create booking
        const booking = await prisma.booking.create({
            data: bookingData,
            include: { service: true },
        });
        // Send confirmation email if email provided
        if (bookingData.email) {
            try {
                await sendBookingConfirmation(bookingData.email, booking);
            }
            catch (emailError) {
                console.error("Failed to send confirmation email:", emailError);
                // Don't fail the booking if email fails
            }
        }
        return booking;
    }
    static async getUserBookings(userId) {
        return prisma.booking.findMany({
            where: { userId },
            include: { service: true },
            orderBy: { createdAt: "desc" },
        });
    }
    static async getAllBookings() {
        return prisma.booking.findMany({
            orderBy: { createdAt: "desc" },
            include: { service: true, user: true },
        });
    }
    static async updateBookingStatus(bookingId, status) {
        const validStatuses = ["PENDING", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED"];
        if (!validStatuses.includes(status)) {
            throw new AppError(400, "Invalid status");
        }
        return prisma.booking.update({
            where: { id: bookingId },
            data: { status },
            include: { service: true, user: true },
        });
    }
    static async getBookingById(id) {
        return prisma.booking.findUnique({
            where: { id },
            include: { service: true, user: true },
        });
    }
}
