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
} from "@shared/schema";
import { randomUUID } from "crypto";

// Simple in-memory storage for demonstration
export class SimpleStorage {
  private users = new Map<string, User>();
  private professionals = new Map<string, Professional>();
  private serviceCategories = new Map<string, ServiceCategory>();
  private reviews = new Map<string, Review>();
  private quotes = new Map<string, Quote>();
  private countries = new Map<string, Country>();
  private cities = new Map<string, City>();
  private localities = new Map<string, Locality>();

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize sample countries
    const usaId = randomUUID();
    const indiaId = randomUUID();
    const ukId = randomUUID();
    
    this.countries.set(usaId, {
      id: usaId,
      name: "United States",
      code: "us",
      isActive: true,
      createdAt: new Date()
    });
    
    this.countries.set(indiaId, {
      id: indiaId,
      name: "India",
      code: "in",
      isActive: true,
      createdAt: new Date()
    });
    
    this.countries.set(ukId, {
      id: ukId,
      name: "United Kingdom",
      code: "gb",
      isActive: true,
      createdAt: new Date()
    });

    // Initialize sample cities
    const newYorkId = randomUUID();
    const delhiId = randomUUID();
    const londonId = randomUUID();
    
    this.cities.set(newYorkId, {
      id: newYorkId,
      name: "New York",
      slug: "new-york",
      countryId: usaId,
      isActive: true,
      createdAt: new Date()
    });
    
    this.cities.set(delhiId, {
      id: delhiId,
      name: "Delhi",
      slug: "delhi",
      countryId: indiaId,
      isActive: true,
      createdAt: new Date()
    });
    
    this.cities.set(londonId, {
      id: londonId,
      name: "London",
      slug: "london",
      countryId: ukId,
      isActive: true,
      createdAt: new Date()
    });

    // Initialize sample service categories
    const categories = [
      { name: "Business", slug: "business", parentId: null, level: 0, sortOrder: 1 },
      { name: "Accounting", slug: "accounting", parentId: null, level: 1, sortOrder: 1 },
      { name: "Marketing", slug: "marketing", parentId: null, level: 1, sortOrder: 2 },
      { name: "Legal", slug: "legal", parentId: null, level: 1, sortOrder: 3 },
      { name: "Health & Wellness", slug: "health-wellness", parentId: null, level: 0, sortOrder: 2 },
      { name: "Life Coaching", slug: "life-coaching", parentId: null, level: 1, sortOrder: 1 },
      { name: "Fitness Training", slug: "fitness-training", parentId: null, level: 1, sortOrder: 2 },
      { name: "Home & Garden", slug: "home-garden", parentId: null, level: 0, sortOrder: 3 },
      { name: "Interior Design", slug: "interior-design", parentId: null, level: 1, sortOrder: 1 },
      { name: "Landscaping", slug: "landscaping", parentId: null, level: 1, sortOrder: 2 },
    ];

    categories.forEach(cat => {
      const id = randomUUID();
      this.serviceCategories.set(id, {
        id,
        name: cat.name,
        slug: cat.slug,
        description: `Professional ${cat.name} services`,
        icon: null,
        parentId: cat.parentId,
        level: cat.level,
        sortOrder: cat.sortOrder,
        isActive: true,
        createdAt: new Date()
      });
    });
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(u => u.email === email);
  }

  async createUser(user: InsertUser): Promise<User> {
    const id = user.id || randomUUID();
    const newUser: User = {
      ...user,
      id,
      createdAt: user.createdAt || new Date(),
      updatedAt: user.updatedAt || new Date()
    };
    this.users.set(id, newUser);
    return newUser;
  }

  // Countries
  async getCountries(): Promise<Country[]> {
    return Array.from(this.countries.values()).filter(c => c.isActive);
  }

  async getCountry(id: string): Promise<Country | undefined> {
    return this.countries.get(id);
  }

  async createCountry(country: InsertCountry): Promise<Country> {
    const id = randomUUID();
    const newCountry: Country = {
      ...country,
      id,
      createdAt: country.createdAt || new Date()
    };
    this.countries.set(id, newCountry);
    return newCountry;
  }

  async updateCountry(id: string, country: Partial<InsertCountry>): Promise<Country | undefined> {
    const existing = this.countries.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...country };
    this.countries.set(id, updated);
    return updated;
  }

  async deleteCountry(id: string): Promise<boolean> {
    return this.countries.delete(id);
  }

  // Cities
  async getCities(countryId?: string): Promise<City[]> {
    let cities = Array.from(this.cities.values()).filter(c => c.isActive);
    if (countryId) {
      cities = cities.filter(c => c.countryId === countryId);
    }
    return cities.sort((a, b) => a.name.localeCompare(b.name));
  }

  async getCity(id: string): Promise<City | undefined> {
    return this.cities.get(id);
  }

  async createCity(city: InsertCity): Promise<City> {
    const id = randomUUID();
    const newCity: City = {
      ...city,
      id,
      createdAt: city.createdAt || new Date()
    };
    this.cities.set(id, newCity);
    return newCity;
  }

  async updateCity(id: string, city: Partial<InsertCity>): Promise<City | undefined> {
    const existing = this.cities.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...city };
    this.cities.set(id, updated);
    return updated;
  }

  async deleteCity(id: string): Promise<boolean> {
    return this.cities.delete(id);
  }

  // Localities
  async getLocalities(cityId?: string): Promise<Locality[]> {
    let localities = Array.from(this.localities.values()).filter(l => l.isActive);
    if (cityId) {
      localities = localities.filter(l => l.cityId === cityId);
    }
    return localities.sort((a, b) => a.name.localeCompare(b.name));
  }

  async getLocality(id: string): Promise<Locality | undefined> {
    return this.localities.get(id);
  }

  async createLocality(locality: InsertLocality): Promise<Locality> {
    const id = randomUUID();
    const newLocality: Locality = {
      ...locality,
      id,
      createdAt: locality.createdAt || new Date()
    };
    this.localities.set(id, newLocality);
    return newLocality;
  }

  async updateLocality(id: string, locality: Partial<InsertLocality>): Promise<Locality | undefined> {
    const existing = this.localities.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...locality };
    this.localities.set(id, updated);
    return updated;
  }

  async deleteLocality(id: string): Promise<boolean> {
    return this.localities.delete(id);
  }

  // Service Categories
  async getServiceCategories(): Promise<ServiceCategory[]> {
    return Array.from(this.serviceCategories.values())
      .filter(c => c.isActive)
      .sort((a, b) => {
        if (a.sortOrder !== b.sortOrder) return (a.sortOrder || 0) - (b.sortOrder || 0);
        return a.name.localeCompare(b.name);
      });
  }

  async getServiceCategory(id: string): Promise<ServiceCategory | undefined> {
    return this.serviceCategories.get(id);
  }

  async getServiceCategoryBySlug(slug: string): Promise<ServiceCategory | undefined> {
    return Array.from(this.serviceCategories.values()).find(c => c.slug === slug);
  }

  async createServiceCategory(category: InsertServiceCategory): Promise<ServiceCategory> {
    const id = randomUUID();
    const newCategory: ServiceCategory = {
      ...category,
      id,
      createdAt: category.createdAt || new Date()
    };
    this.serviceCategories.set(id, newCategory);
    return newCategory;
  }

  async updateServiceCategory(id: string, category: Partial<InsertServiceCategory>): Promise<ServiceCategory | undefined> {
    const existing = this.serviceCategories.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...category };
    this.serviceCategories.set(id, updated);
    return updated;
  }

  async deleteServiceCategory(id: string): Promise<boolean> {
    return this.serviceCategories.delete(id);
  }

  // Professionals
  async getProfessional(id: string): Promise<Professional | undefined> {
    return this.professionals.get(id);
  }

  async getProfessionalByUserId(userId: string): Promise<Professional | undefined> {
    return Array.from(this.professionals.values()).find(p => p.userId === userId);
  }

  async createProfessional(professional: InsertProfessional): Promise<Professional> {
    const id = randomUUID();
    const newProfessional: Professional = {
      ...professional,
      id,
      createdAt: professional.createdAt || new Date(),
      updatedAt: professional.updatedAt || new Date()
    };
    this.professionals.set(id, newProfessional);
    return newProfessional;
  }

  async updateProfessional(id: string, updates: Partial<Professional>): Promise<Professional | undefined> {
    const existing = this.professionals.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates, updatedAt: new Date() };
    this.professionals.set(id, updated);
    return updated;
  }

  async getProfessionals(filters?: { serviceCategory?: string; location?: string; limit?: number }): Promise<ProfessionalWithDetails[]> {
    let professionals = Array.from(this.professionals.values()).filter(p => p.isActive);
    
    if (filters?.limit) {
      professionals = professionals.slice(0, filters.limit);
    }

    return professionals.map(p => ({
      ...p,
      user: {} as User,
      avgRating: 4.5,
      reviewCount: 12,
      serviceCategories: [],
      location: "Sample Location"
    }));
  }

  // Reviews
  async getReviewsByProfessional(professionalId: string): Promise<Review[]> {
    return Array.from(this.reviews.values())
      .filter(r => r.professionalId === professionalId)
      .sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }

  async createReview(review: InsertReview): Promise<Review> {
    const id = randomUUID();
    const newReview: Review = {
      ...review,
      id,
      createdAt: review.createdAt || new Date()
    };
    this.reviews.set(id, newReview);
    return newReview;
  }

  // Quotes
  async getQuote(id: string): Promise<QuoteWithDetails | undefined> {
    const quote = this.quotes.get(id);
    if (!quote) return undefined;
    
    return {
      ...quote,
      customer: {} as User,
      professional: {} as Professional & { user: User },
      serviceCategory: {} as ServiceCategory
    };
  }

  async getQuotesByCustomer(customerId: string): Promise<QuoteWithDetails[]> {
    return Array.from(this.quotes.values())
      .filter(q => q.customerId === customerId)
      .map(q => ({
        ...q,
        customer: {} as User,
        professional: {} as Professional & { user: User },
        serviceCategory: {} as ServiceCategory
      }))
      .sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }

  async getQuotesByProfessional(professionalId: string): Promise<QuoteWithDetails[]> {
    return Array.from(this.quotes.values())
      .filter(q => q.professionalId === professionalId)
      .map(q => ({
        ...q,
        customer: {} as User,
        professional: {} as Professional & { user: User },
        serviceCategory: {} as ServiceCategory
      }))
      .sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }

  async createQuote(quote: InsertQuote): Promise<Quote> {
    const id = randomUUID();
    const newQuote: Quote = {
      ...quote,
      id,
      createdAt: quote.createdAt || new Date(),
      updatedAt: quote.updatedAt || new Date()
    };
    this.quotes.set(id, newQuote);
    return newQuote;
  }

  async updateQuote(id: string, updates: Partial<Quote>): Promise<Quote | undefined> {
    const existing = this.quotes.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates, updatedAt: new Date() };
    this.quotes.set(id, updated);
    return updated;
  }
}

export const storage = new SimpleStorage();