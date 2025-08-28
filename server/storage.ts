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
  type QuoteWithDetails
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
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

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private professionals: Map<string, Professional> = new Map();
  private serviceCategories: Map<string, ServiceCategory> = new Map();
  private reviews: Map<string, Review> = new Map();
  private quotes: Map<string, Quote> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Seed service categories
    const categories: ServiceCategory[] = [
      { id: "cat-1", name: "Home & Garden", description: "House cleaning, gardening, painting, and home improvement", icon: "home", slug: "home-garden" },
      { id: "cat-2", name: "Health & Wellbeing", description: "Personal training, massage therapy, counseling", icon: "heart-pulse", slug: "health-wellbeing" },
      { id: "cat-3", name: "Weddings & Events", description: "Wedding photography, DJs, catering, event planning", icon: "heart", slug: "weddings-events" },
      { id: "cat-4", name: "Business Services", description: "Web design, accounting, marketing, consulting", icon: "briefcase", slug: "business-services" },
      { id: "cat-5", name: "Lessons & Training", description: "Music lessons, tutoring, skills training", icon: "graduation-cap", slug: "lessons-training" },
      { id: "cat-6", name: "Other Services", description: "Pet services, transportation, legal advice", icon: "ellipsis-h", slug: "other-services" }
    ];

    categories.forEach(cat => this.serviceCategories.set(cat.id, cat));

    // Seed users and professionals
    const users: User[] = [
      { id: "user-1", email: "sarah@example.com", password: "hashed", firstName: "Sarah", lastName: "Johnson", userType: "professional", createdAt: new Date() },
      { id: "user-2", email: "michael@example.com", password: "hashed", firstName: "Michael", lastName: "Chen", userType: "professional", createdAt: new Date() },
      { id: "user-3", email: "emily@example.com", password: "hashed", firstName: "Emily", lastName: "Rodriguez", userType: "professional", createdAt: new Date() },
      { id: "user-4", email: "david@example.com", password: "hashed", firstName: "David", lastName: "Thompson", userType: "professional", createdAt: new Date() },
      { id: "customer-1", email: "john@example.com", password: "hashed", firstName: "John", lastName: "Doe", userType: "customer", createdAt: new Date() }
    ];

    users.forEach(user => this.users.set(user.id, user));

    const professionals: Professional[] = [
      {
        id: "prof-1",
        userId: "user-1",
        businessName: "FitLife Personal Training",
        bio: "Certified personal trainer with 8 years of experience helping clients achieve their fitness goals.",
        location: "New York, NY",
        phoneNumber: "+1-555-0101",
        website: "https://fitlifept.com",
        experience: 8,
        hourlyRate: 7500, // $75/hour
        isVerified: true,
        avatar: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
        gallery: ["https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b", "https://images.unsplash.com/photo-1534438327276-14e5300c3a48"],
        services: ["cat-2"],
        availability: "Mon-Fri 6AM-8PM",
        createdAt: new Date()
      },
      {
        id: "prof-2",
        userId: "user-2",
        businessName: "SparkleClean Services",
        bio: "Professional house cleaning service with eco-friendly products and 15 years of experience.",
        location: "Los Angeles, CA",
        phoneNumber: "+1-555-0102",
        website: "https://sparkleclean.com",
        experience: 15,
        hourlyRate: 5000, // $50/hour
        isVerified: true,
        avatar: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
        gallery: ["https://images.unsplash.com/photo-1527515637462-cff94eecc1ac", "https://images.unsplash.com/photo-1558618666-fcd25c85cd64"],
        services: ["cat-1"],
        availability: "Mon-Sat 8AM-6PM",
        createdAt: new Date()
      },
      {
        id: "prof-3",
        userId: "user-3",
        businessName: "Creative Web Solutions",
        bio: "Full-stack web developer specializing in modern, responsive websites for businesses.",
        location: "Chicago, IL",
        phoneNumber: "+1-555-0103",
        website: "https://creativewebsolutions.com",
        experience: 6,
        hourlyRate: 10000, // $100/hour
        isVerified: true,
        avatar: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
        gallery: ["https://images.unsplash.com/photo-1467232004584-a241de8bcf5d", "https://images.unsplash.com/photo-1460925895917-afdab827c52f"],
        services: ["cat-4"],
        availability: "Mon-Fri 9AM-6PM",
        createdAt: new Date()
      },
      {
        id: "prof-4",
        userId: "user-4",
        businessName: "Green Thumb Landscaping",
        bio: "Professional landscaping and garden maintenance with 12 years of experience.",
        location: "Miami, FL",
        phoneNumber: "+1-555-0104",
        website: "https://greenthumblandscaping.com",
        experience: 12,
        hourlyRate: 6000, // $60/hour
        isVerified: true,
        avatar: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
        gallery: ["https://images.unsplash.com/photo-1416879595882-3373a0480b5b", "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae"],
        services: ["cat-1"],
        availability: "Mon-Sat 7AM-5PM",
        createdAt: new Date()
      }
    ];

    professionals.forEach(prof => this.professionals.set(prof.id, prof));

    // Seed reviews
    const reviews: Review[] = [
      { id: "rev-1", professionalId: "prof-1", customerId: "customer-1", rating: 5, comment: "Sarah is an amazing trainer! Helped me reach my fitness goals.", serviceCategoryId: "cat-2", createdAt: new Date() },
      { id: "rev-2", professionalId: "prof-1", customerId: "customer-1", rating: 5, comment: "Professional and knowledgeable. Highly recommend!", serviceCategoryId: "cat-2", createdAt: new Date() },
      { id: "rev-3", professionalId: "prof-2", customerId: "customer-1", rating: 5, comment: "Excellent cleaning service. Very thorough and reliable.", serviceCategoryId: "cat-1", createdAt: new Date() },
      { id: "rev-4", professionalId: "prof-3", customerId: "customer-1", rating: 5, comment: "Created a beautiful website for my business. Great communication throughout.", serviceCategoryId: "cat-4", createdAt: new Date() },
      { id: "rev-5", professionalId: "prof-4", customerId: "customer-1", rating: 4, comment: "Great landscaping work. Very satisfied with the results.", serviceCategoryId: "cat-1", createdAt: new Date() }
    ];

    reviews.forEach(review => this.reviews.set(review.id, review));
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, createdAt: new Date() };
    this.users.set(id, user);
    return user;
  }

  // Professional methods
  async getProfessional(id: string): Promise<Professional | undefined> {
    return this.professionals.get(id);
  }

  async getProfessionalByUserId(userId: string): Promise<Professional | undefined> {
    return Array.from(this.professionals.values()).find(prof => prof.userId === userId);
  }

  async createProfessional(insertProfessional: InsertProfessional): Promise<Professional> {
    const id = randomUUID();
    const professional: Professional = { ...insertProfessional, id, createdAt: new Date() };
    this.professionals.set(id, professional);
    return professional;
  }

  async updateProfessional(id: string, updates: Partial<Professional>): Promise<Professional | undefined> {
    const professional = this.professionals.get(id);
    if (!professional) return undefined;
    
    const updated = { ...professional, ...updates };
    this.professionals.set(id, updated);
    return updated;
  }

  async getProfessionals(filters?: { serviceCategory?: string; location?: string; limit?: number }): Promise<ProfessionalWithDetails[]> {
    let professionals = Array.from(this.professionals.values());
    
    if (filters?.serviceCategory) {
      professionals = professionals.filter(prof => prof.services.includes(filters.serviceCategory!));
    }
    
    if (filters?.location) {
      professionals = professionals.filter(prof => 
        prof.location.toLowerCase().includes(filters.location!.toLowerCase())
      );
    }
    
    if (filters?.limit) {
      professionals = professionals.slice(0, filters.limit);
    }

    return Promise.all(professionals.map(async prof => {
      const user = await this.getUser(prof.userId);
      const reviews = await this.getReviewsByProfessional(prof.id);
      const avgRating = reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
      const serviceCategories = prof.services.map(serviceId => this.serviceCategories.get(serviceId)).filter(Boolean) as ServiceCategory[];
      
      return {
        ...prof,
        user: user!,
        avgRating,
        reviewCount: reviews.length,
        serviceCategories
      };
    }));
  }

  // Service Category methods
  async getServiceCategories(): Promise<ServiceCategory[]> {
    return Array.from(this.serviceCategories.values());
  }

  async getServiceCategory(id: string): Promise<ServiceCategory | undefined> {
    return this.serviceCategories.get(id);
  }

  async getServiceCategoryBySlug(slug: string): Promise<ServiceCategory | undefined> {
    return Array.from(this.serviceCategories.values()).find(cat => cat.slug === slug);
  }

  async createServiceCategory(insertCategory: InsertServiceCategory): Promise<ServiceCategory> {
    const id = randomUUID();
    const category: ServiceCategory = { ...insertCategory, id };
    this.serviceCategories.set(id, category);
    return category;
  }

  // Review methods
  async getReviewsByProfessional(professionalId: string): Promise<Review[]> {
    return Array.from(this.reviews.values()).filter(review => review.professionalId === professionalId);
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const id = randomUUID();
    const review: Review = { ...insertReview, id, createdAt: new Date() };
    this.reviews.set(id, review);
    return review;
  }

  // Quote methods
  async getQuote(id: string): Promise<QuoteWithDetails | undefined> {
    const quote = this.quotes.get(id);
    if (!quote) return undefined;

    const customer = await this.getUser(quote.customerId);
    const professional = await this.getProfessional(quote.professionalId);
    const professionalUser = professional ? await this.getUser(professional.userId) : undefined;
    const serviceCategory = await this.getServiceCategory(quote.serviceCategoryId);

    if (!customer || !professional || !professionalUser || !serviceCategory) {
      return undefined;
    }

    return {
      ...quote,
      customer,
      professional: { ...professional, user: professionalUser },
      serviceCategory
    };
  }

  async getQuotesByCustomer(customerId: string): Promise<QuoteWithDetails[]> {
    const quotes = Array.from(this.quotes.values()).filter(quote => quote.customerId === customerId);
    const quoteDetails = await Promise.all(quotes.map(quote => this.getQuote(quote.id)));
    return quoteDetails.filter(Boolean) as QuoteWithDetails[];
  }

  async getQuotesByProfessional(professionalId: string): Promise<QuoteWithDetails[]> {
    const quotes = Array.from(this.quotes.values()).filter(quote => quote.professionalId === professionalId);
    const quoteDetails = await Promise.all(quotes.map(quote => this.getQuote(quote.id)));
    return quoteDetails.filter(Boolean) as QuoteWithDetails[];
  }

  async createQuote(insertQuote: InsertQuote): Promise<Quote> {
    const id = randomUUID();
    const quote: Quote = { 
      ...insertQuote, 
      id, 
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.quotes.set(id, quote);
    return quote;
  }

  async updateQuote(id: string, updates: Partial<Quote>): Promise<Quote | undefined> {
    const quote = this.quotes.get(id);
    if (!quote) return undefined;
    
    const updated = { ...quote, ...updates, updatedAt: new Date() };
    this.quotes.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
