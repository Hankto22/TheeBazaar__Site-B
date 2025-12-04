import { prisma } from "../app.js";
export class GalleryService {
    static async getGalleryItems(type) {
        return prisma.galleryItem.findMany({
            where: type ? { type } : undefined,
            orderBy: { createdAt: "desc" },
            take: 60,
        });
    }
    static async createGalleryItem(itemData) {
        return prisma.galleryItem.create({
            data: itemData,
        });
    }
    static async getGalleryItemById(id) {
        return prisma.galleryItem.findUnique({
            where: { id },
        });
    }
}
