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
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const cities = pgTable("cities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  countryId: varchar("country_id").notNull().references(() => countries.id),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const localities = pgTable("localities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  cityId: varchar("city_id").notNull().references(() => cities.id),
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
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const professionals = pgTable("professionals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  businessName: text("business_name"),
  bio: text("bio"),
  countryId: varchar("country_id").notNull().references(() => countries.id),
  cityId: varchar("city_id").notNull().references(() => cities.id),
  localityId: varchar("locality_id").references(() => localities.id),
  phoneNumber: text("phone_number"),
  website: text("website"),
  experience: integer("experience"), // years
  hourlyRate: integer("hourly_rate"), // in cents
  isVerified: boolean("is_verified").default(false),
  isActive: boolean("is_active").default(true),
  avatar: text("avatar"),
  gallery: jsonb("gallery").$type<string[]>().default([]),
  services: jsonb("services").$type<string[]>().default([]), // category IDs
  availability: text("availability"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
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

// Enhanced lead form fields with conditional logic
export const leadFormFields = pgTable("lead_form_fields", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  categoryId: varchar("category_id").references(() => serviceCategories.id).notNull(),
  fieldType: varchar("field_type").notNull(), // text, email, phone, select, checkbox, radio, textarea, postcode
  fieldName: varchar("field_name").notNull(),
  label: varchar("label").notNull(),
  labelExtra: text("label_extra"), // Additional help text
  placeholder: varchar("placeholder"),
  required: boolean("required").default(false),
  options: jsonb("options").$type<Array<{id: string, label: string, tags?: string[]}>>().default([]),
  stepNumber: integer("step_number").default(1),
  orderIndex: integer("order_index").default(0),
  isActive: boolean("is_active").default(true),
  isConditional: boolean("is_conditional").default(false), // Whether this field shows conditionally
  rules: jsonb("rules").$type<Array<{
    condition: string; // Field value that triggers this rule
    action: 'show_question' | 'hide_question' | 'append_question'; // What happens when condition is met
    target: string; // Field ID affected by this rule
    value?: string; // Optional value for more complex conditions
  }>>().default([]),
  validation: jsonb("validation").$type<{
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    customMessage?: string;
  }>(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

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
  professionals: many(professionals),
}));

export const citiesRelations = relations(cities, ({ one, many }) => ({
  country: one(countries, {
    fields: [cities.countryId],
    references: [countries.id],
  }),
  localities: many(localities),
  professionals: many(professionals),
}));

export const localitiesRelations = relations(localities, ({ one, many }) => ({
  city: one(cities, {
    fields: [localities.cityId],
    references: [cities.id],
  }),
  professionals: many(professionals),
}));

export const serviceCategoriesRelations = relations(serviceCategories, ({ one, many }) => ({
  parent: one(serviceCategories, {
    fields: [serviceCategories.parentId],
    references: [serviceCategories.id],
  }),
  children: many(serviceCategories),
  reviews: many(reviews),
  quotes: many(quotes),
  leadFormFields: many(leadFormFields),
  leads: many(leads),
}));

export const leadFormFieldsRelations = relations(leadFormFields, ({ one }) => ({
  category: one(serviceCategories, {
    fields: [leadFormFields.categoryId],
    references: [serviceCategories.id],
  }),
}));

export const leadsRelations = relations(leads, ({ one }) => ({
  category: one(serviceCategories, {
    fields: [leads.categoryId],
    references: [serviceCategories.id],
  }),
}));

export const professionalsRelations = relations(professionals, ({ one, many }) => ({
  user: one(users, {
    fields: [professionals.userId],
    references: [users.id],
  }),
  country: one(countries, {
    fields: [professionals.countryId],
    references: [countries.id],
  }),
  city: one(cities, {
    fields: [professionals.cityId],
    references: [cities.id],
  }),
  locality: one(localities, {
    fields: [professionals.localityId],
    references: [localities.id],
  }),
  reviews: many(reviews),
  quotes: many(quotes),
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

export const insertProfessionalSchema = createInsertSchema(professionals).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertServiceCategorySchema = createInsertSchema(serviceCategories).omit({
  id: true,
  createdAt: true,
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

export const insertLeadFormFieldSchema = createInsertSchema(leadFormFields).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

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
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Country = typeof countries.$inferSelect;
export type InsertCountry = z.infer<typeof insertCountrySchema>;

export type City = typeof cities.$inferSelect;
export type InsertCity = z.infer<typeof insertCitySchema>;

export type Locality = typeof localities.$inferSelect;
export type InsertLocality = z.infer<typeof insertLocalitySchema>;

export type Professional = typeof professionals.$inferSelect;
export type InsertProfessional = z.infer<typeof insertProfessionalSchema>;

export type ServiceCategory = typeof serviceCategories.$inferSelect;
export type InsertServiceCategory = z.infer<typeof insertServiceCategorySchema>;

export type Review = typeof reviews.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;

export type Quote = typeof quotes.$inferSelect;
export type InsertQuote = z.infer<typeof insertQuoteSchema>;

export type LeadFormField = typeof leadFormFields.$inferSelect;
export type InsertLeadFormField = z.infer<typeof insertLeadFormFieldSchema>;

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

export type QuoteWithDetails = Quote & {
  customer: User;
  professional: Professional & { user: User };
  serviceCategory: ServiceCategory;
};
