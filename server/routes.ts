import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { db } from "./db";
import { sql } from "drizzle-orm";
import { localities, cities, serviceCategories, countries, insertReviewSchema } from "@shared/schema";
import { z } from "zod";
import { ObjectStorageService, ObjectNotFoundError } from "./objectStorage";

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

  app.get("/api/categories/popular", async (_req, res) => {
    try {
      const popularCategories = await storage.getPopularCategories();
      res.json(popularCategories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch popular categories" });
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

  // Professionals (simplified - removed functionality as per project cleanup)
  app.get("/api/professionals", async (req, res) => {
    try {
      const professionals = await storage.getProfessionals();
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
      res.json(professional);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch professional" });
    }
  });

  // Reviews
  app.get("/api/reviews", async (req, res) => {
    try {
      const reviews = await storage.getReviews();
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  app.get("/api/reviews/country/:countryId", async (req, res) => {
    try {
      const { countryId } = req.params;
      const { limit = "10" } = req.query;
      
      const reviews = await storage.getReviewsByCountry(countryId, parseInt(limit as string));
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reviews by country" });
    }
  });

  app.get("/api/reviews/category/:categoryId", async (req, res) => {
    try {
      const { categoryId } = req.params;
      const { countryId, limit = "10" } = req.query;
      
      const reviews = await storage.getReviewsByCategory(
        categoryId, 
        countryId as string, 
        parseInt(limit as string)
      );
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reviews by category" });
    }
  });

  app.get("/api/reviews/category/:categoryId/country/:countryId", async (req, res) => {
    try {
      const { categoryId, countryId } = req.params;
      const { limit = "10" } = req.query;
      
      const reviews = await storage.getReviewsByCategoryAndCountry(
        categoryId, 
        countryId, 
        parseInt(limit as string)
      );
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reviews by category and country" });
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

  // Search
  app.get("/api/search", async (req, res) => {
    try {
      const { q, category, location } = req.query;
      
      // Return empty array since we removed professionals functionality
      res.json([]);
    } catch (error) {
      res.status(500).json({ message: "Search failed" });
    }
  });

  // Admin API routes
  // Countries endpoint for frontend
  app.get('/api/countries/:code', async (req, res) => {
    try {
      const country = await storage.getCountryByCode(req.params.code);
      if (!country) {
        return res.status(404).json({ message: "Country not found" });
      }
      res.json(country);
    } catch (error) {
      console.error('Error fetching country:', error);
      res.status(500).json({ message: 'Failed to fetch country' });
    }
  });

  app.get("/api/admin/countries", async (req, res) => {
    try {
      const countries = await storage.getCountries();
      res.json(countries);
    } catch (error) {
      console.error("Error fetching countries:", error);
      res.status(500).json({ message: "Failed to fetch countries" });
    }
  });

  app.post("/api/admin/countries", async (req, res) => {
    try {
      const country = await storage.createCountry(req.body);
      res.json(country);
    } catch (error) {
      console.error("Error creating country:", error);
      res.status(500).json({ message: "Failed to create country" });
    }
  });

  app.put("/api/admin/countries/:id", async (req, res) => {
    try {
      const country = await storage.updateCountry(req.params.id, req.body);
      if (!country) {
        return res.status(404).json({ message: "Country not found" });
      }
      res.json(country);
    } catch (error) {
      console.error("Error updating country:", error);
      res.status(500).json({ message: "Failed to update country" });
    }
  });

  app.delete("/api/admin/countries/:id", async (req, res) => {
    try {
      const success = await storage.deleteCountry(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Country not found" });
      }
      res.json({ message: "Country deleted successfully" });
    } catch (error) {
      console.error("Error deleting country:", error);
      res.status(500).json({ message: "Failed to delete country" });
    }
  });

  app.get("/api/admin/cities/:countryId?", async (req, res) => {
    try {
      const cities = await storage.getCities(req.params.countryId);
      res.json(cities);
    } catch (error) {
      console.error("Error fetching cities:", error);
      res.status(500).json({ message: "Failed to fetch cities" });
    }
  });

  app.post("/api/admin/cities", async (req, res) => {
    try {
      const city = await storage.createCity(req.body);
      res.json(city);
    } catch (error) {
      console.error("Error creating city:", error);
      res.status(500).json({ message: "Failed to create city" });
    }
  });

  app.put("/api/admin/cities/:id", async (req, res) => {
    try {
      const city = await storage.updateCity(req.params.id, req.body);
      if (!city) {
        return res.status(404).json({ message: "City not found" });
      }
      res.json(city);
    } catch (error) {
      console.error("Error updating city:", error);
      res.status(500).json({ message: "Failed to update city" });
    }
  });

  app.delete("/api/admin/cities/:id", async (req, res) => {
    try {
      const success = await storage.deleteCity(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "City not found" });
      }
      res.json({ message: "City deleted successfully" });
    } catch (error) {
      console.error("Error deleting city:", error);
      res.status(500).json({ message: "Failed to delete city" });
    }
  });

  app.get("/api/admin/localities/:cityId?", async (req, res) => {
    try {
      const localities = await storage.getLocalities(req.params.cityId);
      res.json(localities);
    } catch (error) {
      console.error("Error fetching localities:", error);
      res.status(500).json({ message: "Failed to fetch localities" });
    }
  });

  app.post("/api/admin/localities", async (req, res) => {
    try {
      const locality = await storage.createLocality(req.body);
      res.json(locality);
    } catch (error) {
      console.error("Error creating locality:", error);
      res.status(500).json({ message: "Failed to create locality" });
    }
  });

  app.put("/api/admin/localities/:id", async (req, res) => {
    try {
      const locality = await storage.updateLocality(req.params.id, req.body);
      if (!locality) {
        return res.status(404).json({ message: "Locality not found" });
      }
      res.json(locality);
    } catch (error) {
      console.error("Error updating locality:", error);
      res.status(500).json({ message: "Failed to update locality" });
    }
  });

  app.delete("/api/admin/localities/:id", async (req, res) => {
    try {
      const success = await storage.deleteLocality(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Locality not found" });
      }
      res.json({ message: "Locality deleted successfully" });
    } catch (error) {
      console.error("Error deleting locality:", error);
      res.status(500).json({ message: "Failed to delete locality" });
    }
  });

  // Global location search endpoint
  app.get("/api/admin/locations/search", async (req, res) => {
    try {
      const { q } = req.query;
      if (!q || typeof q !== 'string') {
        return res.json([]);
      }
      
      const searchTerm = q.toLowerCase();
      const results: any[] = [];
      
      // Search in cities
      const cities = await storage.getCities();
      const matchingCities = cities.filter(city => 
        city.name.toLowerCase().includes(searchTerm)
      );
      
      // Search in localities  
      const localities = await storage.getLocalities();
      const matchingLocalities = localities.filter(locality => 
        locality.name.toLowerCase().includes(searchTerm)
      );
      
      // Format city results with country information
      for (const city of matchingCities) {
        const country = await storage.getCountry(city.countryId);
        results.push({
          type: 'city',
          id: city.id,
          name: city.name,
          location: `${city.name}, ${country?.name || 'Unknown Country'}`,
          country: country?.name || 'Unknown',
          cityName: city.name,
          localityName: null
        });
      }
      
      // Format locality results with city and country information
      for (const locality of matchingLocalities) {
        const city = await storage.getCity(locality.cityId);
        const country = city ? await storage.getCountry(city.countryId) : null;
        results.push({
          type: 'locality',
          id: locality.id,
          name: locality.name,
          location: `${locality.name}, ${city?.name || 'Unknown City'}, ${country?.name || 'Unknown Country'}`,
          country: country?.name || 'Unknown',
          cityName: city?.name || 'Unknown',
          localityName: locality.name
        });
      }
      
      // Sort results by relevance
      results.sort((a, b) => a.name.localeCompare(b.name));
      
      res.json(results.slice(0, 20)); // Limit to 20 results
    } catch (error) {
      console.error("Error searching locations:", error);
      res.status(500).json({ message: "Failed to search locations" });
    }
  });

  app.get("/api/admin/categories", async (req, res) => {
    try {
      const categories = await storage.getServiceCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  app.post("/api/admin/categories", async (req, res) => {
    try {
      const category = await storage.createServiceCategory(req.body);
      res.json(category);
    } catch (error) {
      console.error("Error creating category:", error);
      res.status(500).json({ message: "Failed to create category" });
    }
  });

  app.put("/api/admin/categories/:id", async (req, res) => {
    try {
      const category = await storage.updateServiceCategory(req.params.id, req.body);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      console.error("Error updating category:", error);
      res.status(500).json({ message: "Failed to update category" });
    }
  });

  app.delete("/api/admin/categories/:id", async (req, res) => {
    try {
      const success = await storage.deleteServiceCategory(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.json({ message: "Category deleted successfully" });
    } catch (error) {
      console.error("Error deleting category:", error);
      res.status(500).json({ message: "Failed to delete category" });
    }
  });

  // Global category search endpoint
  app.get("/api/admin/categories/search", async (req, res) => {
    try {
      const { q } = req.query;
      if (!q || typeof q !== 'string') {
        return res.json([]);
      }
      
      const searchTerm = q.toLowerCase();
      const results: any[] = [];
      
      // Get all categories
      const categories = await storage.getServiceCategories();
      
      // Search in all categories
      const matchingCategories = categories.filter(category => 
        category.name.toLowerCase().includes(searchTerm) ||
        (category.description && category.description.toLowerCase().includes(searchTerm))
      );
      
      // Format results with parent information
      for (const category of matchingCategories) {
        if (category.level === 1) {
          // Parent category
          const childCount = categories.filter(c => c.parentId === category.id).length;
          results.push({
            type: 'parent',
            id: category.id,
            name: category.name,
            description: category.description,
            location: `${category.name} (Parent Category)`,
            parentName: null,
            childCount,
            level: category.level
          });
        } else if (category.level === 2 && category.parentId) {
          // Child category
          const parent = categories.find(c => c.id === category.parentId);
          results.push({
            type: 'child',
            id: category.id,
            name: category.name,
            description: category.description,
            location: `${category.name} → ${parent?.name || 'Unknown Parent'}`,
            parentName: parent?.name || 'Unknown',
            parentId: category.parentId,
            level: category.level
          });
        }
      }
      
      // Sort results by relevance and type
      results.sort((a, b) => {
        if (a.type !== b.type) {
          return a.type === 'parent' ? -1 : 1; // Parents first
        }
        return a.name.localeCompare(b.name);
      });
      
      res.json(results.slice(0, 20)); // Limit to 20 results
    } catch (error) {
      console.error("Error searching categories:", error);
      res.status(500).json({ message: "Failed to search categories" });
    }
  });

  app.get("/api/admin/professionals", async (req, res) => {
    // Return empty array since we removed professionals functionality
    res.json([]);
  });

  // Delete professional
  app.delete("/api/admin/professionals/:id", async (req, res) => {
    try {
      const success = await storage.deleteProfessional(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Professional not found" });
      }
      res.json({ message: "Professional deleted successfully" });
    } catch (error) {
      console.error("Error deleting professional:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/admin/professionals/:id", async (req, res) => {
    try {
      const professional = await storage.updateProfessional(req.params.id, req.body);
      res.json(professional);
    } catch (error) {
      console.error("Error updating professional:", error);
      res.status(500).json({ message: "Failed to update professional" });
    }
  });

  // Search suggestions endpoint for autocomplete
  app.get("/api/search/suggestions/:query", async (req, res) => {
    try {
      const query = req.params.query.toLowerCase();
      const categories = await storage.getServiceCategories();
      
      // Filter categories that match the query, are active, AND have a parent (subcategories only)
      const suggestions = categories
        .filter(cat => 
          cat.isActive && 
          cat.parentId && // Only include subcategories (categories with parents)
          cat.name.toLowerCase().includes(query)
        )
        .map(cat => ({
          id: cat.id,
          name: cat.name,
          type: "service",
          category: "Subcategory",
          parentName: categories.find(p => p.id === cat.parentId)?.name || null
        }))
        .slice(0, 6);
      
      res.json(suggestions);
    } catch (error) {
      console.error("Error fetching search suggestions:", error);
      res.status(500).json({ message: "Failed to fetch suggestions" });
    }
  });

  // Removed all form fields API endpoints - using static contact form only

  // Leads API endpoints
  app.post("/api/leads", async (req, res) => {
    try {
      const { contactInfo, formData, categoryId, sessionId, status = "new", priority = "medium" } = req.body;
      
      // Transform nested contactInfo to flat structure for consistency with admin panel
      const leadData = {
        categoryId,
        customerName: contactInfo?.name || "N/A",
        customerEmail: contactInfo?.email || "N/A", 
        customerPhone: contactInfo?.phone || "",
        location: contactInfo?.location || "",
        postcode: "", // Not provided in contactInfo, keep empty for now
        formData: formData || {},
        status,
        priority
      };
      
      let lead;
      
      // If sessionId provided, try to find and update existing incomplete lead
      if (sessionId) {
        const existingLeads = await storage.getLeads();
        const incompleteLead = existingLeads.find(lead => 
          lead.formData && 
          typeof lead.formData === 'object' && 
          'sessionId' in lead.formData && 
          lead.formData.sessionId === sessionId &&
          lead.status === 'incomplete'
        );
        
        if (incompleteLead) {
          console.log("Deleting incomplete lead and creating new complete lead:", incompleteLead.id);
          await storage.deleteLead(incompleteLead.id);
          lead = await storage.createLead(leadData);
          console.log("Successfully deleted incomplete and created new complete lead");
        } else {
          console.log("No matching incomplete lead found, creating new lead");
          lead = await storage.createLead(leadData);
        }
      } else {
        console.log("No sessionId provided, creating new lead");
        lead = await storage.createLead(leadData);
      }
      
      res.json(lead);
    } catch (error) {
      console.error("Error creating/updating lead:", error);
      res.status(500).json({ message: "Failed to process lead" });
    }
  });

  // Removed incomplete lead endpoint - form only saves at final completion

  // Get all leads for admin panel
  app.get("/api/leads", async (req, res) => {
    try {
      const leads = await storage.getLeads();
      res.json(leads);
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({ message: "Failed to fetch leads" });
    }
  });

  app.get("/api/admin/leads", async (req, res) => {
    try {
      const leads = await storage.getLeads();
      res.json(leads);
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({ message: "Failed to fetch leads" });
    }
  });

  // Update lead
  app.put("/api/leads/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updatedLead = await storage.updateLead(id, req.body);
      if (!updatedLead) {
        return res.status(404).json({ message: "Lead not found" });
      }
      res.json(updatedLead);
    } catch (error) {
      console.error("Error updating lead:", error);
      res.status(500).json({ message: "Failed to update lead" });
    }
  });

  // Delete lead
  app.delete("/api/leads/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteLead(id);
      if (!success) {
        return res.status(404).json({ message: "Lead not found" });
      }
      res.json({ message: "Lead deleted successfully" });
    } catch (error) {
      console.error("Error deleting lead:", error);
      res.status(500).json({ message: "Failed to delete lead" });
    }
  });

  // Removed contact form endpoint - using leads endpoint instead

  // Admin - Contact leads management
  app.get('/api/admin/contact-leads', async (req, res) => {
    try {
      const leads = await storage.getLeads();
      res.json(leads);
    } catch (error) {
      console.error('Error fetching contact leads:', error);
      res.status(500).json({ message: 'Failed to fetch contact leads' });
    }
  });

  // Admin - Professionals management  
  app.get('/api/admin/professionals', async (req, res) => {
    console.log("DEBUG: Professionals API called");
    try {
      console.log("DEBUG: About to execute SQL query");
      const result = await db.execute(sql`SELECT COUNT(*) as count FROM professionals`);
      console.log("DEBUG: Count query result:", result);
      
      const fullResult = await db.execute(sql`SELECT * FROM professionals ORDER BY created_at DESC`);
      console.log("DEBUG: Full result:", fullResult);
      
      res.json(fullResult.rows || []);
    } catch (error) {
      console.error("Error fetching professionals:", error);
      res.status(500).json({ message: "Failed to fetch professionals", error: error.message });
    }
  });

  app.post('/api/admin/professionals', async (req, res) => {
    try {
      const professional = await storage.createProfessional(req.body);
      res.json(professional);
    } catch (error) {
      console.error("Error creating professional:", error);
      res.status(500).json({ message: "Failed to create professional" });
    }
  });

  app.put('/api/admin/professionals/:id', async (req, res) => {
    try {
      const professional = await storage.updateProfessional(req.params.id, req.body);
      if (!professional) {
        return res.status(404).json({ message: "Professional not found" });
      }
      res.json(professional);
    } catch (error) {
      console.error("Error updating professional:", error);
      res.status(500).json({ message: "Failed to update professional" });
    }
  });

  app.delete('/api/admin/professionals/:id', async (req, res) => {
    try {
      const success = await storage.deleteProfessional(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Professional not found" });
      }
      res.json({ message: "Professional deleted successfully" });
    } catch (error) {
      console.error("Error deleting professional:", error);
      res.status(500).json({ message: "Failed to delete professional" });
    }
  });

  // Professional registration endpoint
  app.post('/api/register-professional', async (req, res) => {
    try {
      const professionalData = {
        name: req.body.name,
        companyName: req.body.companyName || "",
        email: req.body.email,
        phoneNumber: req.body.phoneNumber || "",
        hasWebsite: req.body.hasWebsite || false,
        companySize: req.body.companySize || "self-employed",
        serviceArea: req.body.serviceArea || "nationwide",
        postcode: req.body.postcode || "",
        serviceRadius: req.body.serviceRadius || 0,
        services: req.body.services || "",
        additionalServices: req.body.additionalServices || "",
        password: req.body.password || "",
        status: 'pending'
      };

      const professional = await storage.createProfessional(professionalData);
      
      // TODO: Send email with login credentials when SENDGRID_API_KEY is available
      // For now, we'll just log the password (remove this in production)
      console.log(`Professional registered: ${professional.email}, Password: ${req.body.password}`);
      
      res.json({ 
        success: true, 
        message: "Registration successful! Login credentials will be sent to your email.",
        professionalId: professional.id 
      });
    } catch (error) {
      console.error("Error registering professional:", error);
      res.status(500).json({ message: "Failed to register professional" });
    }
  });

  // Admin - Get leads for popup forms
  app.get('/api/admin/leads', async (req, res) => {
    try {
      const leads = await storage.getLeads();
      res.json(leads);
    } catch (error) {
      console.error('Error fetching leads:', error);
      res.status(500).json({ message: 'Failed to fetch leads' });
    }
  });

  // Admin - Update lead status
  app.patch('/api/admin/leads/:id/status', async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const lead = await storage.updateLead(id, { status });
      res.json(lead);
    } catch (error) {
      console.error('Error updating lead status:', error);
      res.status(500).json({ message: 'Failed to update lead status' });
    }
  });

  // Reviews endpoints
  app.get("/api/admin/reviews", async (req, res) => {
    try {
      const reviews = await storage.getReviews();
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  app.get("/api/admin/reviews/:id", async (req, res) => {
    try {
      const review = await storage.getReview(req.params.id);
      if (!review) {
        return res.status(404).json({ message: "Review not found" });
      }
      res.json(review);
    } catch (error) {
      console.error("Error fetching review:", error);
      res.status(500).json({ message: "Failed to fetch review" });
    }
  });

  app.post("/api/admin/reviews", async (req, res) => {
    try {
      // Clean up the data to handle empty strings for foreign keys
      const reviewData = {
        ...req.body,
        countryId: req.body.countryId || null,
        categoryId: req.body.categoryId || null,
      };
      
      const review = await storage.createReview(reviewData);
      res.status(201).json(review);
    } catch (error) {
      console.error("Error creating review:", error);
      res.status(500).json({ message: "Failed to create review" });
    }
  });

  app.put("/api/admin/reviews/:id", async (req, res) => {
    try {
      // Clean up the data to handle empty strings for foreign keys
      const reviewData = {
        ...req.body,
        countryId: req.body.countryId || null,
        categoryId: req.body.categoryId || null,
      };
      
      const review = await storage.updateReview(req.params.id, reviewData);
      if (!review) {
        return res.status(404).json({ message: "Review not found" });
      }
      res.json(review);
    } catch (error) {
      console.error("Error updating review:", error);
      res.status(500).json({ message: "Failed to update review" });
    }
  });

  app.delete("/api/admin/reviews/:id", async (req, res) => {
    try {
      const success = await storage.deleteReview(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Review not found" });
      }
      res.json({ message: "Review deleted successfully" });
    } catch (error) {
      console.error("Error deleting review:", error);
      res.status(500).json({ message: "Failed to delete review" });
    }
  });

  app.get("/api/admin/leads/category/:categoryId", async (req, res) => {
    try {
      const leads = await storage.getLeadsByCategory(req.params.categoryId);
      res.json(leads);
    } catch (error) {
      console.error("Error fetching leads by category:", error);
      res.status(500).json({ message: "Failed to fetch leads" });
    }
  });

  app.patch("/api/admin/leads/:id", async (req, res) => {
    try {
      const lead = await storage.updateLead(req.params.id, req.body);
      res.json(lead);
    } catch (error) {
      console.error("Error updating lead:", error);
      res.status(500).json({ message: "Failed to update lead" });
    }
  });

  // Removed clear duplicates endpoint - not needed for optimized system

  // Seed dummy data route
  app.post("/api/seed", async (req, res) => {
    try {
      await storage.seedData();
      res.json({ success: true, message: "Dummy data seeded successfully" });
    } catch (error) {
      console.error("Seeding error:", error);
      res.status(500).json({ error: "Failed to seed data" });
    }
  });

  // Reset and reseed all data
  app.post("/api/reseed", async (req, res) => {
    try {
      // Clear existing data
      await db.delete(localities);
      await db.delete(cities);
      await db.delete(serviceCategories);
      await db.delete(countries);
      
      // Reseed fresh data
      await storage.seedData();
      
      res.json({ success: true, message: "Data reset and reseeded successfully" });
    } catch (error) {
      console.error("Reseeding error:", error);
      res.status(500).json({ error: "Failed to reseed data" });
    }
  });

  // Object Storage routes
  app.get("/public-objects/:filePath(*)", async (req, res) => {
    const filePath = req.params.filePath;
    const objectStorageService = new ObjectStorageService();
    try {
      const file = await objectStorageService.searchPublicObject(filePath);
      if (!file) {
        return res.status(404).json({ error: "File not found" });
      }
      objectStorageService.downloadObject(file, res);
    } catch (error) {
      console.error("Error searching for public object:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/objects/:objectPath(*)", async (req, res) => {
    const objectStorageService = new ObjectStorageService();
    try {
      const objectFile = await objectStorageService.getObjectEntityFile(
        req.path,
      );
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("Error checking object access:", error);
      if (error instanceof ObjectNotFoundError) {
        return res.sendStatus(404);
      }
      return res.sendStatus(500);
    }
  });

  app.post("/api/objects/upload", async (req, res) => {
    const objectStorageService = new ObjectStorageService();
    try {
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      res.json({ uploadURL });
    } catch (error) {
      console.error("Error getting upload URL:", error);
      res.status(500).json({ error: "Failed to get upload URL" });
    }
  });

  app.put("/api/feature-images", async (req, res) => {
    if (!req.body.imageURL) {
      return res.status(400).json({ error: "imageURL is required" });
    }

    try {
      const objectStorageService = new ObjectStorageService();
      const objectPath = objectStorageService.normalizeObjectEntityPath(
        req.body.imageURL,
      );

      res.status(200).json({
        objectPath: objectPath,
      });
    } catch (error) {
      console.error("Error setting feature image:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
