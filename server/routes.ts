import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuoteSchema, insertReviewSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Service Categories
  app.get("/api/categories", async (_req, res) => {
    try {
      const categories = await storage.getServiceCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  app.get("/api/categories/:slug", async (req, res) => {
    try {
      const category = await storage.getServiceCategoryBySlug(req.params.slug);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch category" });
    }
  });

  // Professionals
  app.get("/api/professionals", async (req, res) => {
    try {
      const { serviceCategory, location, limit } = req.query;
      const filters = {
        serviceCategory: serviceCategory as string,
        location: location as string,
        limit: limit ? parseInt(limit as string) : undefined
      };
      
      const professionals = await storage.getProfessionals(filters);
      res.json(professionals);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch professionals" });
    }
  });

  app.get("/api/professionals/:id", async (req, res) => {
    try {
      const professional = await storage.getProfessional(req.params.id);
      if (!professional) {
        return res.status(404).json({ message: "Professional not found" });
      }

      const user = await storage.getUser(professional.userId);
      const reviews = await storage.getReviewsByProfessional(professional.id);
      const avgRating = reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
      
      const serviceCategories = await Promise.all(
        professional.services.map(serviceId => storage.getServiceCategory(serviceId))
      );

      const professionalWithDetails = {
        ...professional,
        user,
        avgRating,
        reviewCount: reviews.length,
        serviceCategories: serviceCategories.filter(Boolean),
        reviews
      };

      res.json(professionalWithDetails);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch professional" });
    }
  });

  // Reviews
  app.get("/api/professionals/:id/reviews", async (req, res) => {
    try {
      const reviews = await storage.getReviewsByProfessional(req.params.id);
      
      // Enhance reviews with customer details
      const reviewsWithCustomers = await Promise.all(
        reviews.map(async (review) => {
          const customer = await storage.getUser(review.customerId);
          return { ...review, customer };
        })
      );

      res.json(reviewsWithCustomers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  app.post("/api/reviews", async (req, res) => {
    try {
      const reviewData = insertReviewSchema.parse(req.body);
      const review = await storage.createReview(reviewData);
      res.status(201).json(review);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid review data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create review" });
    }
  });

  // Quotes
  app.post("/api/quotes", async (req, res) => {
    try {
      const quoteData = insertQuoteSchema.parse(req.body);
      const quote = await storage.createQuote(quoteData);
      res.status(201).json(quote);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid quote data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create quote" });
    }
  });

  app.get("/api/quotes/customer/:customerId", async (req, res) => {
    try {
      const quotes = await storage.getQuotesByCustomer(req.params.customerId);
      res.json(quotes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch quotes" });
    }
  });

  app.get("/api/quotes/professional/:professionalId", async (req, res) => {
    try {
      const quotes = await storage.getQuotesByProfessional(req.params.professionalId);
      res.json(quotes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch quotes" });
    }
  });

  app.patch("/api/quotes/:id", async (req, res) => {
    try {
      const updates = req.body;
      const quote = await storage.updateQuote(req.params.id, updates);
      if (!quote) {
        return res.status(404).json({ message: "Quote not found" });
      }
      res.json(quote);
    } catch (error) {
      res.status(500).json({ message: "Failed to update quote" });
    }
  });

  // Search
  app.get("/api/search", async (req, res) => {
    try {
      const { q, category, location } = req.query;
      
      const professionals = await storage.getProfessionals({
        serviceCategory: category as string,
        location: location as string
      });

      // Simple text search if query provided
      let filteredProfessionals = professionals;
      if (q) {
        const query = (q as string).toLowerCase();
        filteredProfessionals = professionals.filter(prof => 
          prof.businessName?.toLowerCase().includes(query) ||
          prof.bio?.toLowerCase().includes(query) ||
          prof.user.firstName.toLowerCase().includes(query) ||
          prof.user.lastName.toLowerCase().includes(query)
        );
      }

      res.json(filteredProfessionals);
    } catch (error) {
      res.status(500).json({ message: "Search failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
