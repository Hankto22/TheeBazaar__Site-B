import { prisma } from "../app.js";

export class GalleryService {
  static async getGalleryItems(type?: string) {
    return prisma.galleryItem.findMany({
      where: type ? { type } : undefined,
      orderBy: { createdAt: "desc" },
      take: 60,
    });
  }

  static async createGalleryItem(itemData: {
    type: string;
    url: string;
    caption?: string;
    serviceId?: string;
    bookingId?: string;
  }) {
    return prisma.galleryItem.create({
      data: itemData as any,
    });
  }

  static async getGalleryItemById(id: string) {
    return prisma.galleryItem.findUnique({
      where: { id },
    });
  }
}