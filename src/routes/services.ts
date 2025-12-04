import { Hono } from "hono";
import { requireAdmin } from "../middleware/auth.js";
import { ServiceService } from "../services/ServiceService.js";
import { prisma } from "../app.js";

const services = new Hono();

// GET /api/services – public list (only active)
services.get("/", async (c) => {
  const data = await prisma.service.findMany({
    where: { isActive: true },
    orderBy: { priceKsh: "asc" },
  });

  return c.json(
    data.map((s:any) => ({
      id: s.id,
      name: s.name,
      priceKsh: s.priceKsh,
      description: s.description,
      isPopular: s.isPopular,
    }))
  );
});

// GET /api/services/admin – include inactive
services.get("/admin", requireAdmin, async (c) => {
  const data = await prisma.service.findMany({
    orderBy: { createdAt: "desc" },
  });
  return c.json(data);
});

// GET /api/services/:id
services.get("/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const service = await prisma.service.findUnique({ where: { id } });
    if (!service) return c.json({ error: "Service not found" }, 404);
    return c.json(service);
  } catch (error) {
    console.error("Service fetch error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// POST /api/services – create (admin)
services.post("/", requireAdmin, async (c) => {
  try {
    const body = await c.req.json<{
      name: string;
      priceKsh: number;
      description: string;
      isPopular?: boolean;
    }>();

    const created = await prisma.service.create({
      data: {
        name: body.name,
        priceKsh: body.priceKsh,
        description: body.description,
        isPopular: body.isPopular ?? false,
      },
    });

    return c.json(created, 201);
  } catch (error) {
    console.error("Service creation error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// PUT /api/services/:id – update
services.put("/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json<{
      name?: string;
      priceKsh?: number;
      description?: string;
      isPopular?: boolean;
      isActive?: boolean;
    }>();

    const updated = await prisma.service.update({
      where: { id },
      data: body,
    });

    return c.json(updated);
  } catch (error) {
    console.error("Service update error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

// DELETE /api/services/:id – soft delete (isActive = false)
services.delete("/:id", requireAdmin, async (c) => {
  try {
    const id = c.req.param("id");

    const updated = await prisma.service.update({
      where: { id },
      data: { isActive: false },
    });

    return c.json(updated);
  } catch (error) {
    console.error("Service delete error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

export default services;