import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, jsonb, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const effects = pgTable("effects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(),
  code: text("code").notNull(),
  cssCode: text("css_code"),
  complexity: real("complexity").notNull(),
  aiScore: real("ai_score").notNull(),
  potential: text("potential").notNull(),
  markets: text("markets").array().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const renderJobs = pgTable("render_jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  effectId: varchar("effect_id").references(() => effects.id),
  name: text("name").notNull(),
  status: text("status").notNull(), // 'pending' | 'rendering' | 'completed' | 'failed'
  progress: real("progress").default(0),
  quality: text("quality").notNull(), // '8K' | '4K' | 'HD' | 'Mobile'
  outputPath: text("output_path"),
  createdAt: timestamp("created_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

export const packConfigs = pgTable("pack_configs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  market: text("market").notNull(),
  effects: text("effects").array().notNull(),
  qualitySettings: jsonb("quality_settings").notNull(),
  status: text("status").notNull(),
  outputSize: integer("output_size"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const systemMetrics = pgTable("system_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  cpu: real("cpu").notNull(),
  gpu: real("gpu").notNull(),
  memory: real("memory").notNull(),
  temperature: real("temperature").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const marketInsights = pgTable("market_insights", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  marketName: text("market_name").notNull(),
  trend: text("trend").notNull(), // 'up' | 'down' | 'stable'
  popularity: real("popularity").notNull(),
  demandLevel: text("demand_level").notNull(),
  avgRevenue: real("avg_revenue").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const aiEngines = pgTable("ai_engines", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // 'quantum-analyzer' | 'visual-ai' | 'market-ai' | 'evolution-engine'
  status: text("status").notNull(), // 'active' | 'standby' | 'offline'
  performance: real("performance").notNull(),
  lastActive: timestamp("last_active").defaultNow(),
});

// Insert schemas
export const insertEffectSchema = createInsertSchema(effects).omit({ id: true, createdAt: true });
export const insertRenderJobSchema = createInsertSchema(renderJobs).omit({ id: true, createdAt: true, completedAt: true });
export const insertPackConfigSchema = createInsertSchema(packConfigs).omit({ id: true, createdAt: true });
export const insertSystemMetricsSchema = createInsertSchema(systemMetrics).omit({ id: true, timestamp: true });
export const insertMarketInsightSchema = createInsertSchema(marketInsights).omit({ id: true, updatedAt: true });
export const insertAiEngineSchema = createInsertSchema(aiEngines).omit({ id: true, lastActive: true });

// Types
export type Effect = typeof effects.$inferSelect;
export type InsertEffect = z.infer<typeof insertEffectSchema>;
export type RenderJob = typeof renderJobs.$inferSelect;
export type InsertRenderJob = z.infer<typeof insertRenderJobSchema>;
export type PackConfig = typeof packConfigs.$inferSelect;
export type InsertPackConfig = z.infer<typeof insertPackConfigSchema>;
export type SystemMetrics = typeof systemMetrics.$inferSelect;
export type InsertSystemMetrics = z.infer<typeof insertSystemMetricsSchema>;
export type MarketInsight = typeof marketInsights.$inferSelect;
export type InsertMarketInsight = z.infer<typeof insertMarketInsightSchema>;
export type AiEngine = typeof aiEngines.$inferSelect;
export type InsertAiEngine = z.infer<typeof insertAiEngineSchema>;

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});
