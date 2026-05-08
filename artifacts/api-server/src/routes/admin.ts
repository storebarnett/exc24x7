import { Router, type IRouter } from "express";
import bcrypt from "bcryptjs";
import rateLimit from "express-rate-limit";
import { eq, desc, count, sum } from "drizzle-orm";
import { db, usersTable, ticketsTable, softwareToolsTable, contactsTable } from "@workspace/db";
import { AdminLoginBody, UpdateAdminTicketBody, UpdateAdminTicketParams, CreateAdminDownloadBody, UpdateAdminDownloadParams, UpdateAdminDownloadBody, DeleteAdminDownloadParams } from "@workspace/api-zod";
import { logger } from "../lib/logger";

const ADMIN_EMAIL = process.env["ADMIN_EMAIL"] ?? "admin@excellence24x7.com";
const ADMIN_PASSWORD = process.env["ADMIN_PASSWORD"] ?? "Admin@Excellence2024!";

const adminLoginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts. Please try again in 15 minutes." },
  skip: () => process.env["NODE_ENV"] === "development",
});

const router: IRouter = Router();

function requireAdmin(req: any, res: any): boolean {
  if (req.session?.role !== "admin") {
    res.status(401).json({ error: "Admin access required" });
    return false;
  }
  return true;
}

router.post("/admin/login", adminLoginLimiter, async (req, res): Promise<void> => {
  const parsed = AdminLoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { email, password } = parsed.data;

  if (email !== ADMIN_EMAIL) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const isDefaultPassword = ADMIN_PASSWORD === "Admin@Excellence2024!";
  let valid = false;

  if (isDefaultPassword) {
    valid = password === ADMIN_PASSWORD;
  } else {
    valid = await bcrypt.compare(password, ADMIN_PASSWORD);
  }

  if (!valid) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  (req.session as any).userId = 0;
  (req.session as any).role = "admin";

  res.json({
    user: { id: 0, name: "Administrator", email: ADMIN_EMAIL, role: "admin", createdAt: new Date().toISOString() },
    message: "Admin login successful",
  });
});

router.get("/admin/stats", async (req, res): Promise<void> => {
  if (!requireAdmin(req, res)) return;

  const [totalDownloadsResult] = await db
    .select({ total: sum(softwareToolsTable.downloadCount) })
    .from(softwareToolsTable);

  const [totalTicketsResult] = await db
    .select({ total: count() })
    .from(ticketsTable);

  const [openTicketsResult] = await db
    .select({ total: count() })
    .from(ticketsTable)
    .where(eq(ticketsTable.status, "open"));

  const [totalContactsResult] = await db
    .select({ total: count() })
    .from(contactsTable);

  const [totalUsersResult] = await db
    .select({ total: count() })
    .from(usersTable);

  const popularTools = await db
    .select()
    .from(softwareToolsTable)
    .orderBy(desc(softwareToolsTable.downloadCount))
    .limit(5);

  const recentTicketsRaw = await db
    .select({
      id: ticketsTable.id,
      userId: ticketsTable.userId,
      subject: ticketsTable.subject,
      description: ticketsTable.description,
      category: ticketsTable.category,
      status: ticketsTable.status,
      priority: ticketsTable.priority,
      adminNotes: ticketsTable.adminNotes,
      createdAt: ticketsTable.createdAt,
      updatedAt: ticketsTable.updatedAt,
      userName: usersTable.name,
      userEmail: usersTable.email,
    })
    .from(ticketsTable)
    .leftJoin(usersTable, eq(ticketsTable.userId, usersTable.id))
    .orderBy(desc(ticketsTable.createdAt))
    .limit(10);

  res.json({
    totalDownloads: Number(totalDownloadsResult?.total ?? 0),
    totalTickets: Number(totalTicketsResult?.total ?? 0),
    openTickets: Number(openTicketsResult?.total ?? 0),
    totalContacts: Number(totalContactsResult?.total ?? 0),
    totalUsers: Number(totalUsersResult?.total ?? 0),
    popularTools,
    recentTickets: recentTicketsRaw.map(t => ({
      ...t,
      userName: t.userName ?? "",
      userEmail: t.userEmail ?? "",
    })),
  });
});

router.get("/admin/tickets", async (req, res): Promise<void> => {
  if (!requireAdmin(req, res)) return;

  const tickets = await db
    .select({
      id: ticketsTable.id,
      userId: ticketsTable.userId,
      subject: ticketsTable.subject,
      description: ticketsTable.description,
      category: ticketsTable.category,
      status: ticketsTable.status,
      priority: ticketsTable.priority,
      adminNotes: ticketsTable.adminNotes,
      createdAt: ticketsTable.createdAt,
      updatedAt: ticketsTable.updatedAt,
      userName: usersTable.name,
      userEmail: usersTable.email,
    })
    .from(ticketsTable)
    .leftJoin(usersTable, eq(ticketsTable.userId, usersTable.id))
    .orderBy(desc(ticketsTable.createdAt));

  res.json(tickets.map(t => ({
    ...t,
    userName: t.userName ?? "",
    userEmail: t.userEmail ?? "",
  })));
});

router.patch("/admin/tickets/:id", async (req, res): Promise<void> => {
  if (!requireAdmin(req, res)) return;

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = UpdateAdminTicketParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: "Invalid ticket ID" });
    return;
  }

  const parsed = UpdateAdminTicketBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const updateData: Record<string, any> = {};
  if (parsed.data.status !== undefined) updateData.status = parsed.data.status;
  if (parsed.data.adminNotes !== undefined) updateData.adminNotes = parsed.data.adminNotes;
  if (parsed.data.priority !== undefined) updateData.priority = parsed.data.priority;

  const [ticket] = await db
    .update(ticketsTable)
    .set(updateData)
    .where(eq(ticketsTable.id, params.data.id))
    .returning();

  if (!ticket) {
    res.status(404).json({ error: "Ticket not found" });
    return;
  }

  res.json(ticket);
});

router.get("/admin/contacts", async (req, res): Promise<void> => {
  if (!requireAdmin(req, res)) return;

  const contacts = await db
    .select()
    .from(contactsTable)
    .orderBy(desc(contactsTable.createdAt));

  res.json(contacts);
});

router.get("/admin/downloads", async (req, res): Promise<void> => {
  if (!requireAdmin(req, res)) return;

  const tools = await db
    .select()
    .from(softwareToolsTable)
    .orderBy(desc(softwareToolsTable.createdAt));

  res.json(tools);
});

router.post("/admin/downloads", async (req, res): Promise<void> => {
  if (!requireAdmin(req, res)) return;

  const parsed = CreateAdminDownloadBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [tool] = await db
    .insert(softwareToolsTable)
    .values(parsed.data)
    .returning();

  res.status(201).json(tool);
});

router.patch("/admin/downloads/:id", async (req, res): Promise<void> => {
  if (!requireAdmin(req, res)) return;

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = UpdateAdminDownloadParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }

  const parsed = UpdateAdminDownloadBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [tool] = await db
    .update(softwareToolsTable)
    .set(parsed.data)
    .where(eq(softwareToolsTable.id, params.data.id))
    .returning();

  if (!tool) {
    res.status(404).json({ error: "Tool not found" });
    return;
  }

  res.json(tool);
});

router.delete("/admin/downloads/:id", async (req, res): Promise<void> => {
  if (!requireAdmin(req, res)) return;

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = DeleteAdminDownloadParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }

  const [tool] = await db
    .delete(softwareToolsTable)
    .where(eq(softwareToolsTable.id, params.data.id))
    .returning();

  if (!tool) {
    res.status(404).json({ error: "Tool not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;
