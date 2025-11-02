import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const roadmapRequestSchema = z.object({
  business_name: z.string().min(1, "Business name is required"),
  product_description: z.string().min(1, "Product description is required"),
  target_audience: z.string().min(1, "Target audience is required"),
  goal: z.string().min(1, "Goal is required"),
  platforms: z.array(z.string()).min(1, "At least one platform is required"),
  budget: z.enum(["low", "medium", "high"]),
  daily_time_commitment: z.string().min(1, "Time commitment is required"),
  content_strength: z.enum(["beginner", "intermediate", "advanced"]),
  brand_voice: z.enum(["professional", "friendly", "casual", "inspiring", "authoritative"]),
  launch_stage: z.enum(["pre-launch", "just-launched", "growing", "established"]),
});

export type RoadmapRequest = z.infer<typeof roadmapRequestSchema>;
