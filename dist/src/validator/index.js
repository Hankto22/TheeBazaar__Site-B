import { z } from "zod";
// Auth schemas
export const registerSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email"),
    phone: z.string().optional(),
    password: z.string().min(6, "Password must be at least 6 characters"),
});
export const loginSchema = z.object({
    email: z.string().email("Invalid email"),
    password: z.string().min(1, "Password is required"),
});
// Booking schema
export const bookingSchema = z.object({
    fullName: z.string().min(1, "Full name is required"),
    phone: z.string().min(1, "Phone is required"),
    email: z.string().email("Invalid email").optional(),
    carModel: z.string().min(1, "Car model is required"),
    pickupAddress: z.string().min(1, "Pickup address is required"),
    pickupDate: z.string().refine((date) => !isNaN(Date.parse(date)), "Invalid date"),
    pickupTimeSlot: z.string().min(1, "Time slot is required"),
    notificationMethod: z.enum(["SMS", "WHATSAPP", "PHONE"], "Invalid notification method"),
    serviceId: z.string().min(1, "Service ID is required"),
    pickupRequested: z.boolean(),
});
// Service schemas
export const serviceCreateSchema = z.object({
    name: z.string().min(1, "Name is required"),
    priceKsh: z.number().positive("Price must be positive"),
    description: z.string().min(1, "Description is required"),
    isPopular: z.boolean().optional(),
});
export const serviceUpdateSchema = z.object({
    name: z.string().min(1).optional(),
    priceKsh: z.number().positive().optional(),
    description: z.string().min(1).optional(),
    isPopular: z.boolean().optional(),
    isActive: z.boolean().optional(),
});
// Notification schema
export const notificationCreateSchema = z.object({
    title: z.string().min(1, "Title is required"),
    message: z.string().min(1, "Message is required"),
    target: z.enum(["ALL", "USER", "ADMIN"]).optional(),
});
// Gallery schema
export const galleryCreateSchema = z.object({
    type: z.enum(["BEFORE", "AFTER", "ONGOING"]),
    url: z.string().url("Invalid URL"),
    caption: z.string().optional(),
    serviceId: z.string().optional(),
    bookingId: z.string().optional(),
});
// Booking status update
export const bookingStatusSchema = z.object({
    status: z.enum(["PENDING", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED"]),
});
