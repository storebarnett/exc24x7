import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { softwareToolsTable } from "./software_tools";

export const downloadRequestsTable = pgTable("download_requests", {
  id: serial("id").primaryKey(),
  toolId: integer("tool_id").notNull().references(() => softwareToolsTable.id, { onDelete: "cascade" }),
  email: text("email").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertDownloadRequestSchema = createInsertSchema(downloadRequestsTable).omit({ id: true, createdAt: true });
export type InsertDownloadRequest = z.infer<typeof insertDownloadRequestSchema>;
export type DownloadRequest = typeof downloadRequestsTable.$inferSelect;
