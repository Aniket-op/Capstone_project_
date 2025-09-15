import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const solarData = pgTable("solar_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  temperature: real("temperature").notNull(),
  humidity: real("humidity").notNull(),
  current: real("current").notNull(),
  solarIrradiance: real("solar_irradiance").notNull(),
  powerGeneration: real("power_generation").notNull(),
  timeInt: integer("time_int"),
  quarterHour: integer("quarter_hour"),
  dailyYieldSameTimeYesterdayDiff: real("daily_yield_same_time_yesterday_diff"),
  averageDailyYieldSummary: real("average_daily_yield_summary"),
  dependentTemperature: real("dependent_temperature"),
  temperatureIrradiation: real("temperature_irradiation"),
  temperatureTimeOfDay: real("temperature_time_of_day"),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertSolarDataSchema = createInsertSchema(solarData).omit({
  id: true,
  timestamp: true,
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signupSchema = loginSchema.extend({
  username: z.string().min(3, "Username must be at least 3 characters"),
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type SolarData = typeof solarData.$inferSelect;
export type InsertSolarData = z.infer<typeof insertSolarDataSchema>;
export type LoginData = z.infer<typeof loginSchema>;
export type SignupData = z.infer<typeof signupSchema>;
