import { prisma } from "../app.js";
export class ServiceService {
    static async getActiveServices() {
        return prisma.service.findMany({
            where: { isActive: true },
            orderBy: { priceKsh: "asc" },
        });
    }
    static async getAllServices() {
        return prisma.service.findMany({
            orderBy: { createdAt: "desc" },
        });
    }
    static async getServiceById(id) {
        return prisma.service.findUnique({
            where: { id },
        });
    }
    static async createService(serviceData) {
        return prisma.service.create({
            data: {
                name: serviceData.name,
                priceKsh: serviceData.priceKsh,
                description: serviceData.description,
                isPopular: serviceData.isPopular ?? false,
            },
        });
    }
    static async updateService(id, updateData) {
        return prisma.service.update({
            where: { id },
            data: updateData,
        });
    }
    static async deleteService(id) {
        // Soft delete by setting isActive to false
        return prisma.service.update({
            where: { id },
            data: { isActive: false },
        });
    }
}
