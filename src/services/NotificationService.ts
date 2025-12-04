import { prisma } from "../app.js";
import { sendNotification } from "../mailer/index.js";

export class NotificationService {
  static async getNotifications() {
    return prisma.notification.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  }

  static async createNotification(notificationData: {
    title: string;
    message: string;
    target?: string;
    senderId?: string;
  }) {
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

  static async getNotificationById(id: string) {
    return prisma.notification.findUnique({
      where: { id },
      include: { reads: true },
    });
  }

  static async markAsRead(notificationId: string, userId: string) {
    return prisma.notificationRead.create({
      data: {
        notificationId,
        userId,
      },
    });
  }

  static async getUserNotifications(userId: string) {
    return prisma.notificationRead.findMany({
      where: { userId },
      include: { notification: true },
      orderBy: { readAt: "desc" },
    });
  }
}