import { verifyJwt } from "../lib/jwt.js";
import { prisma } from "../app.js";
export const requireAuth = () => {
    return async (c, next) => {
        try {
            const header = c.req.header("Authorization");
            if (!header)
                return c.text("Missing token", 401);
            const token = header.split(" ")[1];
            const payload = await verifyJwt(token);
            const user = await prisma.user.findUnique({
                where: { id: String(payload.id) },
            });
            if (!user)
                return c.text("User not found", 401);
            c.set("user", user);
            await next();
        }
        catch (e) {
            return c.text("Unauthorized", 401);
        }
    };
};
export const requireAdmin = () => {
    return async (c, next) => {
        const user = c.get("user");
        if (!user || user.role !== "ADMIN")
            return c.text("Forbidden", 403);
        await next();
    };
};
export const requireUser = requireAuth;
