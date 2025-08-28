import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  userType: text("user_type", { enum: ["customer", "professional"] }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const serviceCategories = pgTable("service_categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  icon: text("icon").notNull(),
  slug: text("slug").notNull().unique(),
});

export const professionals = pgTable("professionals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  businessName: text("business_name"),
  bio: text("bio"),
  location: text("location").notNull(),
  phoneNumber: text("phone_number"),
  website: text("website"),
  experience: integer("experience"), // years
  hourlyRate: integer("hourly_rate"), // in cents
  isVerified: boolean("is_verified").default(false),
  avatar: text("avatar"),
  gallery: jsonb("gallery").$type<string[]>().default([]),
  services: jsonb("services").$type<string[]>().default([]), // category IDs
  availability: text("availability"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  professionalId: varchar("professional_id").notNull().references(() => professionals.id),
  customerId: varchar("customer_id").notNull().references(() => users.id),
  rating: integer("rating").notNull(), // 1-5
  comment: text("comment"),
  serviceCategoryId: varchar("service_category_id").references(() => serviceCategories.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const quotes = pgTable("quotes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  customerId: varchar("customer_id").notNull().references(() => users.id),
  professionalId: varchar("professional_id").notNull().references(() => professionals.id),
  serviceCategoryId: varchar("service_category_id").notNull().references(() => serviceCategories.id),
  description: text("description").notNull(),
  budget: integer("budget"), // in cents
  location: text("location").notNull(),
  timeline: text("timeline"),
  status: text("status", { enum: ["pending", "quoted", "accepted", "declined", "completed"] }).default("pending"),
  professionalQuote: integer("professional_quote"), // in cents
  professionalMessage: text("professional_message"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertProfessionalSchema = createInsertSchema(professionals).omit({
  id: true,
  createdAt: true,
});

export const insertServiceCategorySchema = createInsertSchema(serviceCategories).omit({
  id: true,
});

export const insertReviewSchema = createInsertSchema(reviews).omit({
  id: true,
  createdAt: true,
});

export const insertQuoteSchema = createInsertSchema(quotes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Professional = typeof professionals.$inferSelect;
export type InsertProfessional = z.infer<typeof insertProfessionalSchema>;

export type ServiceCategory = typeof serviceCategories.$inferSelect;
export type InsertServiceCategory = z.infer<typeof insertServiceCategorySchema>;

export type Review = typeof reviews.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;

export type Quote = typeof quotes.$inferSelect;
export type InsertQuote = z.infer<typeof insertQuoteSchema>;

// Extended types for API responses
export type ProfessionalWithDetails = Professional & {
  user: User;
  avgRating: number;
  reviewCount: number;
  serviceCategories: ServiceCategory[];
};

export type QuoteWithDetails = Quote & {
  customer: User;
  professional: Professional & { user: User };
  serviceCategory: ServiceCategory;
};
