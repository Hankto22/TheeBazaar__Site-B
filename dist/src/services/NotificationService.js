import { prisma } from "../app.js";
import { sendNotification } from "../mailer/index.js";
export class NotificationService {
    static async getNotifications() {
        return prisma.notification.findMany({
            orderBy: { createdAt: "desc" },
            take: 50,
        });
    }
    static async createNotification(notificationData) {
        const notification = await prisma.notification.create({
            data: {
                title: notificationData.title,
                message: notificationData.message,
                target: notificationData.target ?? "ALL",
                senderId: notificationData.senderId,
            },
        });
        // If target is USER or ALL, we could send emails here
        // For now, just return the notification
        // Email sending could be implemented based on user preferences
        return notification;
    }
    static async getNotificationById(id) {
        return prisma.notification.findUnique({
            where: { id },
            include: { reads: true },
        });
    }
    static async markAsRead(notificationId, userId) {
        return prisma.notificationRead.create({
            data: {
                notificationId,
                userId,
            },
        });
    }
    static async getUserNotifications(userId) {
        return prisma.notificationRead.findMany({
            where: { userId },
            include: { notification: true },
            orderBy: { readAt: "desc" },
        });
    }
}
