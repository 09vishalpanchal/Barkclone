import { 
  type User, 
  type InsertUser,
  type ServiceCategory,
  type InsertServiceCategory,

  type Review,
  type InsertReview,
  type Country,
  type InsertCountry,
  type City,
  type InsertCity,
  type Locality,
  type InsertLocality,
  users,
  serviceCategories,

  reviews,
  countries,
  cities,
  localities,
  leads,
  businesses,
  businessCategories,
  businessContacts
} from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq, like, and, sql, desc, inArray } from "drizzle-orm";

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
  getLocalityByCityAndName(cityName: string, localityName: string): Promise<Locality | undefined>;
  getCityByName(cityName: string): Promise<City | undefined>;
  createLocality(locality: InsertLocality): Promise<Locality>;
  updateLocality(id: string, locality: Partial<InsertLocality>): Promise<Locality | undefined>;
  
  // Service Categories
  getServiceCategories(): Promise<ServiceCategory[]>;
  getPopularCategories(): Promise<ServiceCategory[]>;
  getServiceCategory(id: string): Promise<ServiceCategory | undefined>;
  getServiceCategoryBySlug(slug: string): Promise<ServiceCategory | undefined>;
  createServiceCategory(category: InsertServiceCategory): Promise<ServiceCategory>;
  

  
  // Leads
  getLeads(): Promise<any[]>;
  createLead(lead: any): Promise<any>;
  updateLead(id: string, updates: any): Promise<any>;
  deleteLead(id: string): Promise<boolean>;
  
  // Reviews
  getReviews(): Promise<Review[]>;
  getReview(id: string): Promise<Review | undefined>;
  getReviewsByCity(cityId: string, limit?: number): Promise<Review[]>;
  getReviewsByCountry(countryId: string, limit?: number): Promise<Review[]>;
  getReviewsByCategory(categoryId: string, countryId?: string, limit?: number): Promise<Review[]>;
  getReviewsByCategoryAndCountry(categoryId: string, countryId: string, limit?: number): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  updateReview(id: string, updates: Partial<InsertReview>): Promise<Review | undefined>;
  deleteReview(id: string): Promise<boolean>;
  
  // Business Management
  getBusinesses(): Promise<any[]>;
  getBusiness(id: string): Promise<any>;
  createBusiness(business: any): Promise<any>;
  updateBusiness(id: string, updates: any): Promise<any>;
  deleteBusiness(id: string): Promise<boolean>;
  getBusinessCategories(businessId: string): Promise<any[]>;
  setBusinessCategories(businessId: string, categoryIds: string[]): Promise<void>;
  getBusinessContacts(businessId: string): Promise<any[]>;
  createBusinessContact(contact: any): Promise<any>;
  updateBusinessContact(id: string, updates: any): Promise<any>;
  deleteBusinessContact(id: string): Promise<boolean>;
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

  async getCountryByCode(code: string): Promise<Country | undefined> {
    const upperCode = code.toUpperCase();
    const [country] = await db.select().from(countries).where(eq(countries.code, upperCode));
    return country;
  }

  async createCountry(country: InsertCountry): Promise<Country> {
    const [newCountry] = await db.insert(countries).values(country).returning();
    return newCountry;
  }

  async updateCountry(id: string, country: Partial<InsertCountry>): Promise<Country | undefined> {
    // Remove createdAt to avoid timestamp conversion issues
    const { createdAt, ...countryData } = country as any;
    const [updated] = await db.update(countries).set(countryData).where(eq(countries.id, id)).returning();
    return updated;
  }

  async getCities(countryId?: string): Promise<City[]> {
    if (countryId) {
      return await db.select().from(cities)
        .where(and(eq(cities.isActive, true), eq(cities.countryId, countryId)))
        .orderBy(cities.name);
    }
    return await db.select().from(cities)
      .where(eq(cities.isActive, true))
      .orderBy(cities.name);
  }

  async getCity(id: string): Promise<City | undefined> {
    const [city] = await db.select().from(cities).where(eq(cities.id, id));
    return city;
  }

  async getCityByName(cityName: string): Promise<City | undefined> {
    const [city] = await db.select().from(cities).where(
      sql`LOWER(${cities.name}) = LOWER(${cityName})`
    );
    return city;
  }

  async createCity(city: InsertCity): Promise<City> {
    const [newCity] = await db.insert(cities).values(city).returning();
    return newCity;
  }

  async updateCity(id: string, city: Partial<InsertCity>): Promise<City | undefined> {
    // Remove createdAt to avoid timestamp conversion issues
    const { createdAt, ...cityData } = city as any;
    const [updated] = await db.update(cities).set(cityData).where(eq(cities.id, id)).returning();
    return updated;
  }

  async getLocalities(cityId?: string): Promise<Locality[]> {
    if (cityId) {
      return await db.select().from(localities)
        .where(and(eq(localities.isActive, true), eq(localities.cityId, cityId)))
        .orderBy(localities.name);
    }
    return await db.select().from(localities)
      .where(eq(localities.isActive, true))
      .orderBy(localities.name);
  }

  async getLocality(id: string): Promise<Locality | undefined> {
    const [locality] = await db.select().from(localities).where(eq(localities.id, id));
    return locality;
  }

  async getLocalityByCityAndName(cityName: string, localityName: string): Promise<Locality | undefined> {
    const result = await db
      .select({
        locality: localities
      })
      .from(localities)
      .innerJoin(cities, eq(localities.cityId, cities.id))
      .where(
        and(
          sql`LOWER(${localities.name}) = LOWER(${localityName})`,
          sql`LOWER(${cities.name}) = LOWER(${cityName})`
        )
      )
      .limit(1);
    
    return result[0]?.locality;
  }

  async createLocality(locality: InsertLocality): Promise<Locality> {
    const [newLocality] = await db.insert(localities).values(locality).returning();
    return newLocality;
  }

  async updateLocality(id: string, locality: Partial<InsertLocality>): Promise<Locality | undefined> {
    // Remove createdAt to avoid timestamp conversion issues
    const { createdAt, ...localityData } = locality as any;
    const [updated] = await db.update(localities).set(localityData).where(eq(localities.id, id)).returning();
    return updated;
  }



  // Leads operations  
  async getLeads(): Promise<any[]> {
    try {
      const result = await db.select().from(leads).orderBy(desc(leads.createdAt));
      return result;
    } catch (error) {
      console.error("Error fetching leads:", error);
      return [];
    }
  }

  async createLead(lead: any): Promise<any> {
    try {
      const [newLead] = await db.insert(leads).values(lead).returning();
      return newLead;
    } catch (error) {
      console.error("Error creating lead:", error);
      throw error;
    }
  }

  async updateLead(id: string, updates: any): Promise<any> {
    try {
      const [updated] = await db.update(leads).set({ ...updates, updatedAt: new Date() }).where(eq(leads.id, id)).returning();
      return updated;
    } catch (error) {
      console.error("Error updating lead:", error);
      throw error;
    }
  }

  async deleteLead(id: string): Promise<boolean> {
    try {
      const result = await db.delete(leads).where(eq(leads.id, id));
      return (result.rowCount ?? 0) > 0;
    } catch (error) {
      console.error("Error deleting lead:", error);
      return false;
    }
  }

  // Service Categories  
  async getServiceCategories(): Promise<ServiceCategory[]> {
    return await db.select().from(serviceCategories)
      .where(eq(serviceCategories.isActive, true))
      .orderBy(serviceCategories.sortOrder, serviceCategories.name);
  }

  async getPopularCategories(): Promise<ServiceCategory[]> {
    return await db.select().from(serviceCategories)
      .where(and(eq(serviceCategories.isActive, true), eq(serviceCategories.isPopular, true)))
      .orderBy(serviceCategories.sortOrder, serviceCategories.name);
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

  // Reviews operations
  async getReviews(): Promise<Review[]> {
    try {
      // Use raw SQL to avoid Drizzle issues with array fields
      const result = await db.execute(sql`
        SELECT id, customer_name, rating, review_text, 
               country_id, category_ids, position, is_active, 
               created_at, updated_at
        FROM reviews 
        ORDER BY created_at DESC
      `);
      
      return result.rows.map((row: any) => ({
        id: row.id,
        customerName: row.customer_name,
        rating: row.rating,
        reviewText: row.review_text,
        countryId: row.country_id,
        categoryIds: row.category_ids,
        position: row.position,
        isActive: row.is_active,
        createdAt: new Date(row.created_at),
        updatedAt: new Date(row.updated_at),
      }));
    } catch (error) {
      console.error("Error fetching reviews:", error);
      return [];
    }
  }

  async getReview(id: string): Promise<Review | undefined> {
    const [review] = await db.select().from(reviews).where(eq(reviews.id, id));
    return review;
  }

  async getReviewsByCity(cityId: string, limit: number = 10): Promise<Review[]> {
    try {
      // Get reviews from the same country as the selected city
      const result = await db.execute(sql`
        SELECT r.id, r.customer_name, r.rating, r.review_text, 
               r.country_id, r.category_ids, r.position, r.is_active, 
               r.created_at, r.updated_at
        FROM reviews r
        JOIN cities ci ON r.country_id = ci.country_id
        WHERE ci.id = ${cityId} AND r.is_active = true
        ORDER BY r.created_at DESC
        LIMIT ${limit}
      `);
      
      return result.rows.map((row: any) => ({
        id: row.id,
        customerName: row.customer_name,
        rating: row.rating,
        reviewText: row.review_text,
        comment: row.review_text, // Alias for compatibility
        countryId: row.country_id,
        categoryIds: row.category_ids,
        position: row.position,
        isActive: row.is_active,
        createdAt: new Date(row.created_at),
        updatedAt: new Date(row.updated_at),
      }));
    } catch (error) {
      console.error("Error fetching reviews by city:", error);
      return [];
    }
  }

  async getReviewsByCountry(countryId: string, limit: number = 10): Promise<Review[]> {
    try {
      const result = await db.execute(sql`
        SELECT id, customer_name, rating, review_text, 
               country_id, category_ids, position, is_active, 
               created_at, updated_at
        FROM reviews 
        WHERE country_id = ${countryId} AND is_active = true
        ORDER BY created_at DESC
        LIMIT ${limit}
      `);
      
      return result.rows.map((row: any) => ({
        id: row.id,
        customerName: row.customer_name,
        rating: row.rating,
        reviewText: row.review_text,
        countryId: row.country_id,
        categoryIds: row.category_ids,
        position: row.position,
        isActive: row.is_active,
        createdAt: new Date(row.created_at),
        updatedAt: new Date(row.updated_at),
      }));
    } catch (error) {
      console.error("Error fetching reviews by country:", error);
      return [];
    }
  }

  async getReviewsByCategory(categoryId: string, countryId?: string, limit: number = 10): Promise<Review[]> {
    try {
      let query = sql`
        SELECT id, customer_name, rating, review_text, 
               country_id, category_ids, position, is_active, 
               created_at, updated_at
        FROM reviews 
        WHERE is_active = true AND ${categoryId} = ANY(category_ids)
      `;
      
      if (countryId) {
        query = sql`${query} AND country_id = ${countryId}`;
      }
      
      query = sql`${query} ORDER BY created_at DESC LIMIT ${limit}`;
      
      const result = await db.execute(query);
      
      return result.rows.map((row: any) => ({
        id: row.id,
        customerName: row.customer_name,
        rating: row.rating,
        reviewText: row.review_text,
        countryId: row.country_id,
        categoryIds: row.category_ids,
        position: row.position,
        isActive: row.is_active,
        createdAt: new Date(row.created_at),
        updatedAt: new Date(row.updated_at),
      }));
    } catch (error) {
      console.error("Error fetching reviews by category:", error);
      return [];
    }
  }

  async getReviewsByCategoryAndCountry(categoryId: string, countryId: string, limit: number = 10): Promise<Review[]> {
    try {
      const result = await db.execute(sql`
        SELECT id, customer_name, rating, review_text, 
               country_id, category_ids, position, is_active, 
               created_at, updated_at
        FROM reviews 
        WHERE country_id = ${countryId} 
          AND is_active = true 
          AND ${categoryId} = ANY(category_ids)
        ORDER BY created_at DESC
        LIMIT ${limit}
      `);
      
      return result.rows.map((row: any) => ({
        id: row.id,
        customerName: row.customer_name,
        rating: row.rating,
        reviewText: row.review_text,
        countryId: row.country_id,
        categoryIds: row.category_ids,
        position: row.position,
        isActive: row.is_active,
        createdAt: new Date(row.created_at),
        updatedAt: new Date(row.updated_at),
      }));
    } catch (error) {
      console.error("Error fetching reviews by category and country:", error);
      return [];
    }
  }

  async createReview(reviewData: InsertReview): Promise<Review> {
    try {
      const cleanData = {
        ...reviewData,
        countryId: reviewData.countryId || null,
        categoryIds: reviewData.categoryIds || null,
      };
      const [review] = await db.insert(reviews).values(cleanData).returning();
      return review;
    } catch (error) {
      console.error("Error creating review:", error);
      throw error;
    }
  }

  async updateReview(id: string, updates: Partial<InsertReview>): Promise<Review | undefined> {
    try {
      const cleanUpdates = {
        ...updates,
        countryId: updates.countryId || null,
        categoryIds: updates.categoryIds || null,
        updatedAt: new Date(),
      };
      const [updated] = await db.update(reviews).set(cleanUpdates).where(eq(reviews.id, id)).returning();
      return updated;
    } catch (error) {
      console.error("Error updating review:", error);
      throw error;
    }
  }

  async deleteReview(id: string): Promise<boolean> {
    const result = await db.delete(reviews).where(eq(reviews.id, id));
    return (result.rowCount ?? 0) > 0;
  }
  
  // Removed Lead Form Fields methods - using static contact form only

  async seedData() {
    // Seed countries
    const existingCountries = await this.getCountries();
    if (existingCountries.length === 0) {
      await db.insert(countries).values([
        { name: "United States", code: "US" },
        { name: "United Kingdom", code: "GB" },
        { name: "India", code: "IN" },
        { name: "Canada", code: "CA" },
        { name: "Australia", code: "AU" },
      ]);
    }

    // Seed cities with slugs
    const existingCities = await this.getCities();
    if (existingCities.length === 0) {
      const gbCountry = await db.select().from(countries).where(eq(countries.code, "UK")).limit(1);
      if (gbCountry.length > 0) {
        await db.insert(cities).values([
          { name: "West Midlands", slug: "west-midlands", countryId: gbCountry[0].id },
          { name: "London", slug: "london", countryId: gbCountry[0].id },
          { name: "Manchester", slug: "manchester", countryId: gbCountry[0].id },
          { name: "Liverpool", slug: "liverpool", countryId: gbCountry[0].id },
          { name: "Leeds", slug: "leeds", countryId: gbCountry[0].id },
        ]);
      }
    }

    // Seed localities with slugs
    const existingLocalities = await this.getLocalities();
    if (existingLocalities.length === 0) {
      const westMidlands = await db.select().from(cities).where(eq(cities.slug, "west-midlands")).limit(1);
      if (westMidlands.length > 0) {
        await db.insert(localities).values([
          { name: "Birmingham", slug: "birmingham", cityId: westMidlands[0].id },
          { name: "Coventry", slug: "coventry", cityId: westMidlands[0].id },
          { name: "Wolverhampton", slug: "wolverhampton", cityId: westMidlands[0].id },
          { name: "Walsall", slug: "walsall", cityId: westMidlands[0].id },
        ]);
      }
    }

    // Seed service categories
    const existingCategories = await this.getServiceCategories();
    if (existingCategories.length === 0) {
      // Main categories
      const mainCategories: InsertServiceCategory[] = [
        { name: "Business", description: "Business services and professional consulting", icon: "💼", slug: "business", level: 1, sortOrder: 1 },
        { name: "Home & Garden", description: "House cleaning, gardening, painting, and home improvement", icon: "🏠", slug: "home-garden", level: 1, sortOrder: 2 },
        { name: "Health & Wellbeing", description: "Personal training, massage therapy, counseling", icon: "💪", slug: "health-wellbeing", level: 1, sortOrder: 3 },
        { name: "Weddings & Events", description: "Wedding photography, DJs, catering, event planning", icon: "💒", slug: "weddings-events", level: 1, sortOrder: 4 },
        { name: "Lessons & Training", description: "Music lessons, tutoring, skills training", icon: "🎓", slug: "lessons-training", level: 1, sortOrder: 5 },
      ];

      await db.insert(serviceCategories).values(mainCategories);

      // Get the Business category to add subcategories
      const businessCategory = await db.select().from(serviceCategories).where(eq(serviceCategories.slug, "business")).limit(1);
      if (businessCategory.length > 0) {
        const businessSubcategories: InsertServiceCategory[] = [
          { name: "Accountants", description: "Tax preparation, bookkeeping, financial planning", icon: "📊", slug: "accountants", level: 2, parentId: businessCategory[0].id, sortOrder: 1 },
          { name: "Web Design", description: "Website design and development services", icon: "🌐", slug: "web-design", level: 2, parentId: businessCategory[0].id, sortOrder: 2 },
          { name: "Marketing", description: "Digital marketing, SEO, advertising services", icon: "📱", slug: "marketing", level: 2, parentId: businessCategory[0].id, sortOrder: 3 },
          { name: "Legal Services", description: "Lawyers, solicitors, legal advice", icon: "⚖️", slug: "legal-services", level: 2, parentId: businessCategory[0].id, sortOrder: 4 },
          { name: "Business Consulting", description: "Strategy, operations, management consulting", icon: "📈", slug: "business-consulting", level: 2, parentId: businessCategory[0].id, sortOrder: 5 },
        ];

        await db.insert(serviceCategories).values(businessSubcategories);
      }
    }
  }

  // Business Management Implementation
  async getBusinesses(): Promise<any[]> {
    return await db.select().from(businesses).orderBy(desc(businesses.createdAt));
  }

  async getBusinessesWithCategories(): Promise<any[]> {
    const allBusinesses = await db.select().from(businesses).orderBy(desc(businesses.createdAt));
    
    // For each business, get its categories
    const businessesWithCategories = await Promise.all(
      allBusinesses.map(async (business) => {
        const categories = await this.getBusinessCategories(business.id);
        return {
          ...business,
          categories
        };
      })
    );
    
    return businessesWithCategories;
  }

  async getBusiness(id: string): Promise<any> {
    console.log('🗄️ [Storage] getBusiness called with ID:', id);
    const [business] = await db.select().from(businesses).where(eq(businesses.id, id));
    console.log('🗄️ [Storage] Database returned business:', business);
    
    if (!business) {
      console.log('🗄️ [Storage] No business found, returning undefined');
      return undefined;
    }

    // Get categories and contacts
    console.log('🗄️ [Storage] Fetching categories and contacts...');
    const categories = await this.getBusinessCategories(id);
    const contacts = await this.getBusinessContacts(id);
    console.log('🗄️ [Storage] Categories:', categories);
    console.log('🗄️ [Storage] Contacts:', contacts);

    const result = {
      ...business,
      categories,
      contacts
    };
    console.log('🗄️ [Storage] Final result to return:', result);
    return result;
  }

  async createBusiness(business: any): Promise<any> {
    const [newBusiness] = await db.insert(businesses).values(business).returning();
    return newBusiness;
  }

  async updateBusiness(id: string, updates: any): Promise<any> {
    const [updated] = await db.update(businesses).set(updates).where(eq(businesses.id, id)).returning();
    return updated;
  }

  async deleteBusiness(id: string): Promise<boolean> {
    // Delete related records first
    await db.delete(businessCategories).where(eq(businessCategories.businessId, id));
    await db.delete(businessContacts).where(eq(businessContacts.businessId, id));
    
    const deleted = await db.delete(businesses).where(eq(businesses.id, id));
    return deleted.rowCount > 0;
  }

  async getBusinessCategories(businessId: string): Promise<any[]> {
    const result = await db
      .select({
        id: businessCategories.id,
        businessId: businessCategories.businessId,
        categoryId: businessCategories.categoryId,
        category: serviceCategories,
      })
      .from(businessCategories)
      .innerJoin(serviceCategories, eq(businessCategories.categoryId, serviceCategories.id))
      .where(eq(businessCategories.businessId, businessId));
    
    return result;
  }

  async setBusinessCategories(businessId: string, categoryIds: string[]): Promise<void> {
    // Delete existing categories
    await db.delete(businessCategories).where(eq(businessCategories.businessId, businessId));
    
    // Insert new categories
    if (categoryIds.length > 0) {
      const values = categoryIds.map(categoryId => ({
        businessId,
        categoryId,
      }));
      await db.insert(businessCategories).values(values);
    }
  }

  async getBusinessContacts(businessId: string): Promise<any[]> {
    const result = await db
      .select({
        contact: businessContacts,
        city: cities,
        locality: localities,
      })
      .from(businessContacts)
      .leftJoin(cities, eq(businessContacts.cityId, cities.id))
      .leftJoin(localities, eq(businessContacts.localityId, localities.id))
      .where(eq(businessContacts.businessId, businessId))
      .orderBy(desc(businessContacts.isPrimary), businessContacts.createdAt);
    
    return result.map(row => ({
      ...row.contact,
      city: row.city,
      locality: row.locality,
    }));
  }

  async createBusinessContact(contact: any): Promise<any> {
    const [newContact] = await db.insert(businessContacts).values(contact).returning();
    return newContact;
  }

  async updateBusinessContact(id: string, updates: any): Promise<any> {
    const [updated] = await db.update(businessContacts).set(updates).where(eq(businessContacts.id, id)).returning();
    return updated;
  }

  async deleteBusinessContact(id: string): Promise<boolean> {
    const deleted = await db.delete(businessContacts).where(eq(businessContacts.id, id));
    return deleted.rowCount > 0;
  }
}

// Initialize the storage without seeding
const storage = new DatabaseStorage();

export { storage };
