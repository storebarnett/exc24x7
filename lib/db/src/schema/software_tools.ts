import { pgTable, text, serial, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const softwareToolsTable = pgTable("software_tools", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  platform: text("platform").notNull(),
  category: text("category").notNull(),
  version: text("version").notNull(),
  fileSize: text("file_size").notNull(),
  downloadUrl: text("download_url"),
  externalUrl: text("external_url"),
  useExternalUrl: boolean("use_external_url").notNull().default(false),
  featured: boolean("featured").notNull().default(false),
  downloadCount: integer("download_count").notNull().default(0),
  iconUrl: text("icon_url"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertSoftwareToolSchema = createInsertSchema(softwareToolsTable).omit({ id: true, createdAt: true, updatedAt: true, downloadCount: true });
export type InsertSoftwareTool = z.infer<typeof insertSoftwareToolSchema>;
export type SoftwareTool = typeof softwareToolsTable.$inferSelect;
