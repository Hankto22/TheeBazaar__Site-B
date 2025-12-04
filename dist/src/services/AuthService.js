import { prisma } from "../app.js";
import { hashPassword, verifyPassword } from "../lib/hash.js";
import { signJwt } from "../lib/jwt.js";
import { AppError } from "../middleware/errorHandler.js";
export class AuthService {
    static async register(userData) {
        // Check if user exists
        const existing = await prisma.user.findUnique({
            where: { email: userData.email }
        });
        if (existing) {
            throw new AppError(409, "User already exists");
        }
        // Hash password
        const hashedPassword = hashPassword(userData.password);
        // Create user
        const user = await prisma.user.create({
            data: {
                name: userData.name,
                email: userData.email,
                phone: userData.phone,
                passwordHash: hashedPassword,
            },
            select: { id: true, name: true, email: true, role: true },
        });
        // Generate JWT
        const token = await signJwt({
            id: user.id,
            role: user.role,
        });
        return { user, token };
    }
    static async login(credentials) {
        // Find user
        const user = await prisma.user.findUnique({
            where: { email: credentials.email }
        });
        if (!user) {
            throw new AppError(401, "Invalid credentials");
        }
        // Check password
        const isValid = verifyPassword(credentials.password, user.passwordHash);
        if (!isValid) {
            throw new AppError(401, "Invalid credentials");
        }
        // Generate JWT
        const token = await signJwt({
            id: user.id,
            role: user.role,
        });
        return {
            user: { id: user.id, name: user.name, email: user.email, role: user.role },
            token
        };
    }
    static async getUserById(id) {
        return prisma.user.findUnique({
            where: { id },
            select: { id: true, name: true, email: true, role: true, phone: true }
        });
    }
}
