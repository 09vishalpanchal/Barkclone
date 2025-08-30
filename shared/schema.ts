import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb, boolean, decimal, index } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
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

// Location hierarchy: Countries -> Cities -> Localities
export const countries = pgTable("countries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  code: text("code").notNull().unique(), // ISO country code
  featureImageUrl: text("feature_image_url"), // Optional feature image
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const cities = pgTable("cities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  countryId: varchar("country_id").notNull().references(() => countries.id),
  featureImageUrl: text("feature_image_url"), // Optional feature image
  isActive: boolean("is_active").default(true),
  isPopular: boolean("is_popular").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const localities = pgTable("localities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  cityId: varchar("city_id").notNull().references(() => cities.id),
  featureImageUrl: text("feature_image_url"), // Optional feature image
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Hierarchical service categories
export const serviceCategories = pgTable("service_categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  icon: text("icon"),
  slug: text("slug").notNull().unique(),
  parentId: varchar("parent_id").references(() => serviceCategories.id),
  level: integer("level").notNull().default(1), // 1=main, 2=sub, 3=sub-sub, etc.
  sortOrder: integer("sort_order").default(0),
  featureImageUrl: text("feature_image_url"), // Optional feature image
  svgIcon: text("svg_icon"), // Optional SVG icon content for subcategories
  isActive: boolean("is_active").default(true),
  isPopular: boolean("is_popular").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Professionals table for professional registration
export const professionals = pgTable("professionals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  companyName: text("company_name"),
  email: text("email").notNull().unique(),
  phoneNumber: text("phone_number"),
  hasWebsite: boolean("has_website").default(false),
  companySize: varchar("company_size"), // "self-employed", "2-10", "11-50", "51-200", "200+"
  serviceArea: varchar("service_area"), // "nationwide" or "local"
  postcode: text("postcode"),
  serviceRadius: integer("service_radius"), // miles for local service
  services: text("services"), // Primary services selected
  additionalServices: text("additional_services"), // Additional services from step 4
  password: text("password"), // Auto-generated password
  status: varchar("status").default("pending"), // pending, approved, rejected
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Removed lead form fields table - using static contact form only

// Leads table to store form submissions
export const leads = pgTable("leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  categoryId: varchar("category_id").references(() => serviceCategories.id).notNull(),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  customerPhone: text("customer_phone"),
  location: text("location"),
  postcode: text("postcode"),
  formData: jsonb("form_data").$type<Record<string, any>>().notNull(), // Stores all form field responses
  status: varchar("status").default("new"), // new, contacted, quoted, closed, incomplete
  priority: varchar("priority").default("medium"), // low, medium, high
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Relations
export const countriesRelations = relations(countries, ({ many }) => ({
  cities: many(cities),
}));

export const citiesRelations = relations(cities, ({ one, many }) => ({
  country: one(countries, {
    fields: [cities.countryId],
    references: [countries.id],
  }),
  localities: many(localities),
}));

export const localitiesRelations = relations(localities, ({ one }) => ({
  city: one(cities, {
    fields: [localities.cityId],
    references: [cities.id],
  }),
}));

export const serviceCategoriesRelations = relations(serviceCategories, ({ one, many }) => ({
  parent: one(serviceCategories, {
    fields: [serviceCategories.parentId],
    references: [serviceCategories.id],
  }),
  children: many(serviceCategories),
  leads: many(leads),
}));

export const leadsRelations = relations(leads, ({ one }) => ({
  category: one(serviceCategories, {
    fields: [leads.categoryId],
    references: [serviceCategories.id],
  }),
}));

export const professionalsRelations = relations(professionals, ({ many }) => ({
  // Can add relations to services offered later if needed
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertCountrySchema = createInsertSchema(countries).omit({
  id: true,
  createdAt: true,
});

export const insertCitySchema = createInsertSchema(cities).omit({
  id: true,
  createdAt: true,
});

export const insertLocalitySchema = createInsertSchema(localities).omit({
  id: true,
  createdAt: true,
});

export const insertServiceCategorySchema = createInsertSchema(serviceCategories).omit({
  id: true,
  createdAt: true,
});

export const insertProfessionalSchema = createInsertSchema(professionals).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Removed insertLeadFormFieldSchema - using static contact form only

export const insertLeadSchema = createInsertSchema(leads).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Types
export type User = typeof users.$inferSelect;

// Contact Form Leads
export const contactLeads = pgTable("contact_leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  email: varchar("email").notNull(),
  phone: varchar("phone"),
  subject: varchar("subject").notNull(),
  message: text("message").notNull(),
  country: varchar("country"),
  status: varchar("status").default("new"), // new, responded, closed
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type ContactLead = typeof contactLeads.$inferSelect;
export type InsertContactLead = typeof contactLeads.$inferInsert;

// Reviews table for managing customer reviews
export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  customerName: varchar("customer_name").notNull(),
  rating: integer("rating").notNull(), // 1-5 stars
  reviewText: text("review_text").notNull(),
  
  // Display settings
  countryId: varchar("country_id").references(() => countries.id),
  categoryIds: varchar("category_ids").array(), // Array of category IDs
  position: varchar("position").notNull().default("home"), // "home" or "category"
  isActive: boolean("is_active").notNull().default(true),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const reviewsRelations = relations(reviews, ({ one }) => ({
  country: one(countries, {
    fields: [reviews.countryId],
    references: [countries.id],
  }),
}));

export const insertReviewSchema = createInsertSchema(reviews).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type Review = typeof reviews.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Country = typeof countries.$inferSelect;
export type InsertCountry = z.infer<typeof insertCountrySchema>;

export type City = typeof cities.$inferSelect;
export type InsertCity = z.infer<typeof insertCitySchema>;

export type Locality = typeof localities.$inferSelect;
export type InsertLocality = z.infer<typeof insertLocalitySchema>;

export type ServiceCategory = typeof serviceCategories.$inferSelect;
export type InsertServiceCategory = z.infer<typeof insertServiceCategorySchema>;

export type Professional = typeof professionals.$inferSelect;
export type InsertProfessional = z.infer<typeof insertProfessionalSchema>;

// Removed LeadFormField types - using static contact form only

export type Lead = typeof leads.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;

// Extended types for API responses
export type ProfessionalWithDetails = Professional & {
  user: User;
  avgRating: number;
  reviewCount: number;
  serviceCategories: ServiceCategory[];
  location?: string; // Computed location string
};

// Removed quote-related types as quotes table was removed
