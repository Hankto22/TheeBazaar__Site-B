import { Hono } from "hono";
import { validateBody } from "../middleware/validation.js";
import { registerSchema, loginSchema } from "../validator/index.js";
import { AuthService } from "../services/AuthService.js";
import { successResponse } from "../middleware/errorHandler.js";

const auth = new Hono();

// POST /api/auth/register
auth.post("/register", validateBody(registerSchema), async (c) => {
  const body = (c as any).get("validatedBody");
  const result = await AuthService.register(body);
  return c.json(successResponse(result, "User registered successfully"), 201);
});

// POST /api/auth/login
auth.post("/login", validateBody(loginSchema), async (c) => {
  const body = (c as any).get("validatedBody");
  const result = await AuthService.login(body);
  return c.json(successResponse(result, "Login successful"));
});

export default auth;