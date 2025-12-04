export const validateBody = (schema) => async (c, next) => {
    try {
        const body = await c.req.json();
        const result = schema.safeParse(body);
        if (!result.success) {
            return c.json({ error: "Validation failed", details: result.error.issues }, 400);
        }
        c.set("validatedBody", result.data);
        await next();
    }
    catch (error) {
        return c.json({ error: "Invalid JSON" }, 400);
    }
};
