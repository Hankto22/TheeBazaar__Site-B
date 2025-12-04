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

  static async getServiceById(id: string) {
    return prisma.service.findUnique({
      where: { id },
    });
  }

  static async createService(serviceData: {
    name: string;
    priceKsh: number;
    description: string;
    isPopular?: boolean;
  }) {
    return prisma.service.create({
      data: {
        name: serviceData.name,
        priceKsh: serviceData.priceKsh,
        description: serviceData.description,
        isPopular: serviceData.isPopular ?? false,
      },
    });
  }

  static async updateService(id: string, updateData: {
    name?: string;
    priceKsh?: number;
    description?: string;
    isPopular?: boolean;
    isActive?: boolean;
  }) {
    return prisma.service.update({
      where: { id },
      data: updateData,
    });
  }

  static async deleteService(id: string) {
    // Soft delete by setting isActive to false
    return prisma.service.update({
      where: { id },
      data: { isActive: false },
    });
  }
}