import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const petReports = pgTable("pet_reports", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  lostDate: text("lost_date").notNull(),
  lostLocation: text("lost_location").notNull(),
  petName: text("pet_name").notNull(),
  petSpecies: text("pet_species").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const advertiserApplications = pgTable("advertiser_applications", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  companyName: text("company_name").notNull(),
  representativeName: text("representative_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertPetReportSchema = createInsertSchema(petReports).pick({
  lostDate: true,
  lostLocation: true,
  petName: true,
  petSpecies: true,
  email: true,
  phone: true,
});

export const insertAdvertiserApplicationSchema = createInsertSchema(advertiserApplications).pick({
  companyName: true,
  representativeName: true,
  phone: true,
  email: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type PetReport = typeof petReports.$inferSelect;
export type InsertPetReport = z.infer<typeof insertPetReportSchema>;
export type AdvertiserApplication = typeof advertiserApplications.$inferSelect;
export type InsertAdvertiserApplication = z.infer<typeof insertAdvertiserApplicationSchema>;
