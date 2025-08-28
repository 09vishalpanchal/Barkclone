import { 
  type User, 
  type InsertUser,
  type Professional,
  type InsertProfessional,
  type ServiceCategory,
  type InsertServiceCategory,
  type Review,
  type InsertReview,
  type Quote,
  type InsertQuote,
  type ProfessionalWithDetails,
  type QuoteWithDetails,
  type Country,
  type InsertCountry,
  type City,
  type InsertCity,
  type Locality,
  type InsertLocality,
  users,
  professionals,
  serviceCategories,
  reviews,
  quotes,
  countries,
  cities,
  localities
} from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Location operations
  getCountries(): Promise<Country[]>;
  getCountry(id: string): Promise<Country | undefined>;
  createCountry(country: InsertCountry): Promise<Country>;
  updateCountry(id: string, country: Partial<InsertCountry>): Promise<Country | undefined>;

  getCities(countryId?: string): Promise<City[]>;
  getCity(id: string): Promise<City | undefined>;
  createCity(city: InsertCity): Promise<City>;
  updateCity(id: string, city: Partial<InsertCity>): Promise<City | undefined>;

  getLocalities(cityId?: string): Promise<Locality[]>;
  getLocality(id: string): Promise<Locality | undefined>;
  createLocality(locality: InsertLocality): Promise<Locality>;
  updateLocality(id: string, locality: Partial<InsertLocality>): Promise<Locality | undefined>;
  
  // Professionals
  getProfessional(id: string): Promise<Professional | undefined>;
  getProfessionalByUserId(userId: string): Promise<Professional | undefined>;
  createProfessional(professional: InsertProfessional): Promise<Professional>;
  updateProfessional(id: string, updates: Partial<Professional>): Promise<Professional | undefined>;
  getProfessionals(filters?: { serviceCategory?: string; location?: string; limit?: number }): Promise<ProfessionalWithDetails[]>;
  
  // Service Categories
  getServiceCategories(): Promise<ServiceCategory[]>;
  getServiceCategory(id: string): Promise<ServiceCategory | undefined>;
  getServiceCategoryBySlug(slug: string): Promise<ServiceCategory | undefined>;
  createServiceCategory(category: InsertServiceCategory): Promise<ServiceCategory>;
  
  // Reviews
  getReviewsByProfessional(professionalId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  
  // Quotes
  getQuote(id: string): Promise<QuoteWithDetails | undefined>;
  getQuotesByCustomer(customerId: string): Promise<QuoteWithDetails[]>;
  getQuotesByProfessional(professionalId: string): Promise<QuoteWithDetails[]>;
  createQuote(quote: InsertQuote): Promise<Quote>;
  updateQuote(id: string, updates: Partial<Quote>): Promise<Quote | undefined>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  // Location operations
  async getCountries(): Promise<Country[]> {
    return await db.select().from(countries).where(eq(countries.isActive, true)).orderBy(countries.name);
  }

  async getCountry(id: string): Promise<Country | undefined> {
    const [country] = await db.select().from(countries).where(eq(countries.id, id));
    return country;
  }

  async createCountry(country: InsertCountry): Promise<Country> {
    const [newCountry] = await db.insert(countries).values(country).returning();
    return newCountry;
  }

  async updateCountry(id: string, country: Partial<InsertCountry>): Promise<Country | undefined> {
    const [updated] = await db.update(countries).set(country).where(eq(countries.id, id)).returning();
    return updated;
  }

  async getCities(countryId?: string): Promise<City[]> {
    const query = db.select().from(cities).where(eq(cities.isActive, true));
    if (countryId) {
      query.where(eq(cities.countryId, countryId));
    }
    return await query.orderBy(cities.name);
  }

  async getCity(id: string): Promise<City | undefined> {
    const [city] = await db.select().from(cities).where(eq(cities.id, id));
    return city;
  }

  async createCity(city: InsertCity): Promise<City> {
    const [newCity] = await db.insert(cities).values(city).returning();
    return newCity;
  }

  async updateCity(id: string, city: Partial<InsertCity>): Promise<City | undefined> {
    const [updated] = await db.update(cities).set(city).where(eq(cities.id, id)).returning();
    return updated;
  }

  async getLocalities(cityId?: string): Promise<Locality[]> {
    const query = db.select().from(localities).where(eq(localities.isActive, true));
    if (cityId) {
      query.where(eq(localities.cityId, cityId));
    }
    return await query.orderBy(localities.name);
  }

  async getLocality(id: string): Promise<Locality | undefined> {
    const [locality] = await db.select().from(localities).where(eq(localities.id, id));
    return locality;
  }

  async createLocality(locality: InsertLocality): Promise<Locality> {
    const [newLocality] = await db.insert(localities).values(locality).returning();
    return newLocality;
  }

  async updateLocality(id: string, locality: Partial<InsertLocality>): Promise<Locality | undefined> {
    const [updated] = await db.update(localities).set(locality).where(eq(localities.id, id)).returning();
    return updated;
  }

  // Professional operations
  async getProfessional(id: string): Promise<Professional | undefined> {
    const [professional] = await db.select().from(professionals).where(eq(professionals.id, id));
    return professional;
  }

  async getProfessionalByUserId(userId: string): Promise<Professional | undefined> {
    const [professional] = await db.select().from(professionals).where(eq(professionals.userId, userId));
    return professional;
  }

  async createProfessional(professional: InsertProfessional): Promise<Professional> {
    const [newProfessional] = await db.insert(professionals).values(professional).returning();
    return newProfessional;
  }

  async updateProfessional(id: string, updates: Partial<Professional>): Promise<Professional | undefined> {
    const [updated] = await db.update(professionals).set({ ...updates, updatedAt: new Date() }).where(eq(professionals.id, id)).returning();
    return updated;
  }

  async getProfessionals(filters?: { serviceCategory?: string; location?: string; limit?: number }): Promise<ProfessionalWithDetails[]> {
    // For now, return basic professionals - can be enhanced with joins later
    const result = await db.select().from(professionals).where(eq(professionals.isActive, true)).limit(filters?.limit || 50);
    return result.map(p => ({
      ...p,
      user: {} as User, // Will be populated with joins in future
      avgRating: 0,
      reviewCount: 0,
      serviceCategories: []
    }));
  }

  // Service Categories  
  async getServiceCategories(): Promise<ServiceCategory[]> {
    return await db.select().from(serviceCategories).where(eq(serviceCategories.isActive, true)).orderBy(serviceCategories.sortOrder, serviceCategories.name);
  }

  async getServiceCategory(id: string): Promise<ServiceCategory | undefined> {
    const [category] = await db.select().from(serviceCategories).where(eq(serviceCategories.id, id));
    return category;
  }

  async getServiceCategoryBySlug(slug: string): Promise<ServiceCategory | undefined> {
    const [category] = await db.select().from(serviceCategories).where(eq(serviceCategories.slug, slug));
    return category;
  }

  async createServiceCategory(category: InsertServiceCategory): Promise<ServiceCategory> {
    const [newCategory] = await db.insert(serviceCategories).values(category).returning();
    return newCategory;
  }

  // Reviews
  async getReviewsByProfessional(professionalId: string): Promise<Review[]> {
    return await db.select().from(reviews).where(eq(reviews.professionalId, professionalId)).orderBy(reviews.createdAt);
  }

  async createReview(review: InsertReview): Promise<Review> {
    const [newReview] = await db.insert(reviews).values(review).returning();
    return newReview;
  }

  // Quotes
  async getQuote(id: string): Promise<QuoteWithDetails | undefined> {
    const [quote] = await db.select().from(quotes).where(eq(quotes.id, id));
    if (!quote) return undefined;
    
    // Will be enhanced with joins later
    return {
      ...quote,
      customer: {} as User,
      professional: {} as Professional & { user: User },
      serviceCategory: {} as ServiceCategory
    };
  }

  async getQuotesByCustomer(customerId: string): Promise<QuoteWithDetails[]> {
    const result = await db.select().from(quotes).where(eq(quotes.customerId, customerId)).orderBy(quotes.createdAt);
    return result.map(q => ({
      ...q,
      customer: {} as User,
      professional: {} as Professional & { user: User },
      serviceCategory: {} as ServiceCategory
    }));
  }

  async getQuotesByProfessional(professionalId: string): Promise<QuoteWithDetails[]> {
    const result = await db.select().from(quotes).where(eq(quotes.professionalId, professionalId)).orderBy(quotes.createdAt);
    return result.map(q => ({
      ...q,
      customer: {} as User,
      professional: {} as Professional & { user: User },
      serviceCategory: {} as ServiceCategory
    }));
  }

  async createQuote(quote: InsertQuote): Promise<Quote> {
    const [newQuote] = await db.insert(quotes).values(quote).returning();
    return newQuote;
  }

  async updateQuote(id: string, updates: Partial<Quote>): Promise<Quote | undefined> {
    const [updated] = await db.update(quotes).set({ ...updates, updatedAt: new Date() }).where(eq(quotes.id, id)).returning();
    return updated;
  }

  async seedData() {
    // Seed countries
    const existingCountries = await this.getCountries();
    if (existingCountries.length === 0) {
      await db.insert(countries).values([
        { name: "United States", code: "US" },
        { name: "United Kingdom", code: "UK" },
        { name: "India", code: "IN" },
        { name: "Canada", code: "CA" },
        { name: "Australia", code: "AU" },
      ]);
    }

    // Seed service categories
    const existingCategories = await this.getServiceCategories();
    if (existingCategories.length === 0) {
      const categories: InsertServiceCategory[] = [
        { name: "Home & Garden", description: "House cleaning, gardening, painting, and home improvement", icon: "🏠", slug: "home-garden", level: 1 },
        { name: "Health & Wellbeing", description: "Personal training, massage therapy, counseling", icon: "💪", slug: "health-wellbeing", level: 1 },
        { name: "Weddings & Events", description: "Wedding photography, DJs, catering, event planning", icon: "💒", slug: "weddings-events", level: 1 },
        { name: "Business Services", description: "Web design, accounting, marketing, consulting", icon: "💼", slug: "business-services", level: 1 },
        { name: "Lessons & Training", description: "Music lessons, tutoring, skills training", icon: "🎓", slug: "lessons-training", level: 1 },
        { name: "Other Services", description: "Pet services, transportation, legal advice", icon: "⚙️", slug: "other-services", level: 1 }
      ];

      await db.insert(serviceCategories).values(categories);
    }
  }
}

// Initialize and seed the storage
const storage = new DatabaseStorage();
storage.seedData().catch(console.error);

export { storage };
