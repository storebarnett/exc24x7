import { Router, type IRouter } from "express";
import { eq, ilike, and, sql, desc } from "drizzle-orm";
import { db, softwareToolsTable, downloadRequestsTable } from "@workspace/db";
import { ListDownloadsQueryParams, RequestDownloadBody, GetDownloadParams, RequestDownloadParams } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/downloads/featured", async (_req, res): Promise<void> => {
  const tools = await db
    .select()
    .from(softwareToolsTable)
    .where(eq(softwareToolsTable.featured, true))
    .orderBy(desc(softwareToolsTable.downloadCount))
    .limit(6);

  res.json(tools);
});

router.get("/downloads", async (req, res): Promise<void> => {
  const parsed = ListDownloadsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid query parameters" });
    return;
  }

  const { platform, search } = parsed.data;

  const conditions = [];
  if (platform && platform !== "all") {
    conditions.push(eq(softwareToolsTable.platform, platform));
  }
  if (search) {
    conditions.push(ilike(softwareToolsTable.name, `%${search}%`));
  }

  const tools = conditions.length > 0
    ? await db.select().from(softwareToolsTable).where(and(...conditions)).orderBy(desc(softwareToolsTable.downloadCount))
    : await db.select().from(softwareToolsTable).orderBy(desc(softwareToolsTable.downloadCount));

  res.json(tools);
});

router.get("/downloads/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetDownloadParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }

  const [tool] = await db
    .select()
    .from(softwareToolsTable)
    .where(eq(softwareToolsTable.id, params.data.id));

  if (!tool) {
    res.status(404).json({ error: "Tool not found" });
    return;
  }

  res.json(tool);
});

router.post("/downloads/:id/request", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = RequestDownloadParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }

  const parsed = RequestDownloadBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [tool] = await db
    .select()
    .from(softwareToolsTable)
    .where(eq(softwareToolsTable.id, params.data.id));

  if (!tool) {
    res.status(404).json({ error: "Tool not found" });
    return;
  }

  await db.insert(downloadRequestsTable).values({
    toolId: tool.id,
    email: parsed.data.email,
  });

  await db
    .update(softwareToolsTable)
    .set({ downloadCount: sql`${softwareToolsTable.downloadCount} + 1` })
    .where(eq(softwareToolsTable.id, tool.id));

  res.json({
    downloadUrl: tool.downloadUrl ?? null,
    externalUrl: tool.externalUrl ?? null,
    useExternalUrl: tool.useExternalUrl,
    message: "Download request recorded. Your download will begin shortly.",
  });
});

export default router;
