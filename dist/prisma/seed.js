import { config } from 'dotenv';
config();
import { PrismaClient } from '@prisma/client';
console.log('DATABASE_URL:', process.env.DATABASE_URL);
const prisma = new PrismaClient();
async function main() {
    // Create admin user
    const admin = await prisma.user.upsert({
        where: { email: 'admin@theebazaar.com' },
        update: {},
        create: {
            name: 'Admin User',
            email: 'admin@theebazaar.com',
            phone: '+254700000000',
            role: 'ADMIN',
            passwordHash: '$2b$10$4APCBUj.QdEgiWBI91YJ5.Zj.ku39jDqnhvksGoHD5kbGtDKz4kcO', // hash for 'password123'
        },
    });
    // Create sample services
    const services = [
        {
            name: 'Basic Wash',
            priceKsh: 500,
            description: 'Exterior wash, wheel cleaning, and basic interior vacuum.',
            isPopular: false,
        },
        {
            name: 'Premium Wash',
            priceKsh: 1200,
            description: 'Full exterior detailing, interior cleaning, wax protection.',
            isPopular: true,
        },
        {
            name: 'Deluxe Detail',
            priceKsh: 3500,
            description: 'Complete detailing including engine bay, upholstery cleaning, and ceramic coating.',
            isPopular: false,
        },
        {
            name: 'Interior Deep Clean',
            priceKsh: 2000,
            description: 'Thorough interior cleaning, stain removal, and odor elimination.',
            isPopular: false,
        },
    ];
    for (const service of services) {
        try {
            await prisma.service.create({
                data: service,
            });
        }
        catch (e) {
            // Ignore if already exists
        }
    }
    // Create sample notifications
    const notifications = [
        {
            title: 'Welcome to Thee Bazaar Carwash',
            message: 'Thank you for choosing our premium car care services. Book your first wash today!',
            target: 'ALL',
        },
        {
            title: 'New Premium Package Available',
            message: 'Try our new Premium Wash package with ceramic coating for just KSh 1,200.',
            target: 'ALL',
        },
    ];
    for (const notification of notifications) {
        await prisma.notification.create({
            data: notification,
        });
    }
    console.log('Database seeded successfully');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
