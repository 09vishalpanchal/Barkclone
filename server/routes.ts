import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { db } from "./db";
import { sql, eq, and } from "drizzle-orm";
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



  // Location Search API for autocomplete
  // Find location by slug endpoint for URL detection
  app.get('/api/locations/find-by-slug', async (req, res) => {
    try {
      const { slug } = req.query;
      
      if (!slug || typeof slug !== 'string') {
        return res.status(400).json({ success: false, message: 'Slug is required' });
      }
      
      // Parse URL formats:
      // City format: "jaipur" 
      // Locality format: "jaipur-mansarover" (city-locality for API compatibility)
      const parts = slug.split('-');
      
      if (parts.length >= 2) {
        const cityName = parts[0].replace(/-/g, ' ');
        const localityName = parts.slice(1).join('-').replace(/-/g, ' ');
        
        // Find locality by name and city
        const locality = await storage.getLocalityByCityAndName(cityName, localityName);
        
        if (locality) {
          const city = await storage.getCity(locality.cityId);
          const country = city ? await storage.getCountry(city.countryId) : null;
          
          return res.json({
            success: true,
            location: {
              type: 'locality',
              id: locality.id,
              name: locality.name,
              city: { ...city, country },
              locality: locality
            }
          });
        }
      }
      
      // Fallback: try to find as city
      const cityName = slug.replace(/-/g, ' ');
      const city = await storage.getCityByName(cityName);
      
      if (city) {
        const country = await storage.getCountry(city.countryId);
        return res.json({
          success: true,
          location: {
            type: 'city',
            id: city.id,
            name: city.name,
            city: { ...city, country }
          }
        });
      }
      
      return res.json({ success: false, message: 'Location not found' });
      
    } catch (error) {
      console.error('Error finding location by slug:', error);
      res.status(500).json({ success: false, message: 'Internal server error' });
    }
  });

  app.get("/api/locations/search", async (req, res) => {
    try {
      const { q, limit = "10" } = req.query as { q?: string; limit?: string };
      
      if (!q || q.trim().length < 2) {
        return res.json([]);
      }

      const searchTerm = q.trim().toLowerCase();
      const searchLimit = Math.min(parseInt(limit), 20);

      // Search cities using simple database queries
      const cityResults = await db.select({
        id: cities.id,
        name: cities.name,
        countryId: cities.countryId,
        type: sql<string>`'city'`
      })
      .from(cities)
      .where(
        and(
          sql`LOWER(${cities.name}) LIKE ${`%${searchTerm}%`}`,
          eq(cities.isActive, true)
        )
      )
      .limit(Math.ceil(searchLimit / 2));

      // Search localities
      const localityResults = await db.select({
        id: localities.id,
        name: localities.name,
        cityId: localities.cityId,
        type: sql<string>`'locality'`
      })
      .from(localities)
      .where(
        and(
          sql`LOWER(${localities.name}) LIKE ${`%${searchTerm}%`}`,
          eq(localities.isActive, true)
        )
      )
      .limit(Math.ceil(searchLimit / 2));

      // Get countries for mapping
      const allCountries = await storage.getCountries();
      const allCities = await storage.getCities();

      // Format results
      const results = [
        ...cityResults.map(city => {
          const country = allCountries.find(c => c.id === city.countryId);
          return {
            id: city.id,
            name: city.name,
            type: 'city',
            country: {
              id: country?.id || '',
              name: country?.name || 'India',
              code: country?.code?.toLowerCase() || 'in'
            },
            displayName: `${city.name}, ${country?.name || 'India'}`
          };
        }),
        ...localityResults.map(locality => {
          const parentCity = allCities.find(c => c.id === locality.cityId);
          const country = allCountries.find(c => c.id === parentCity?.countryId);
          return {
            id: locality.id,
            name: locality.name,
            type: 'locality',
            country: {
              id: country?.id || '',
              name: country?.name || 'India',
              code: country?.code?.toLowerCase() || 'in'
            },
            displayName: `${locality.name}, ${parentCity?.name || 'Unknown City'}, ${country?.name || 'India'}`,
            city: {
              id: parentCity?.id || '',
              name: parentCity?.name || 'Unknown City',
              countryId: parentCity?.countryId || '',
              isActive: parentCity?.isActive ?? true,
              createdAt: parentCity?.createdAt || new Date(),
              updatedAt: parentCity?.updatedAt || new Date(),
              country: {
                id: country?.id || '',
                name: country?.name || 'India',
                code: country?.code?.toLowerCase() || 'in'
              }
            }
          };
        })
      ].slice(0, searchLimit);

      res.json(results);
    } catch (error) {
      console.error("Error searching locations:", error);
      res.status(500).json({ message: "Failed to search locations" });
    }
  });

  // Get city by slug endpoint for URL-based location detection
  app.get("/api/cities/by-slug/:slug", async (req, res) => {
    try {
      const slug = req.params.slug.toLowerCase();
      const allCities = await storage.getCities();
      const allCountries = await storage.getCountries();
      
      // Find city by name or slug match
      const foundCity = allCities.find(city => 
        city.name.toLowerCase().replace(/\s+/g, '-') === slug ||
        city.name.toLowerCase() === slug.replace(/-/g, ' ')
      );
      
      if (!foundCity) {
        return res.status(404).json({ error: "City not found" });
      }

      const country = allCountries.find(c => c.id === foundCity.countryId);
      const cityWithCountry = { ...foundCity, country };
      
      res.json(cityWithCountry);
    } catch (error) {
      console.error("Error finding city by slug:", error);
      res.status(500).json({ error: "Failed to find city" });
    }
  });

  // Get locality by slug endpoint for URL-based location detection  
  app.get("/api/localities/by-slug/:citySlug/:localitySlug", async (req, res) => {
    try {
      const { citySlug, localitySlug } = req.params;
      const citySlugLower = citySlug.toLowerCase();
      const localitySlugLower = localitySlug.toLowerCase();
      
      const allCities = await storage.getCities();
      const allLocalities = await storage.getLocalities();
      const allCountries = await storage.getCountries();
      
      // Find city first
      const foundCity = allCities.find(city => 
        city.name.toLowerCase().replace(/\s+/g, '-') === citySlugLower ||
        city.name.toLowerCase() === citySlugLower.replace(/-/g, ' ')
      );
      
      if (!foundCity) {
        return res.status(404).json({ error: "City not found" });
      }

      // Find locality in that city
      const foundLocality = allLocalities.find(locality => 
        locality.cityId === foundCity.id &&
        (locality.name.toLowerCase().replace(/\s+/g, '-') === localitySlugLower ||
         locality.name.toLowerCase() === localitySlugLower.replace(/-/g, ' '))
      );
      
      if (!foundLocality) {
        return res.status(404).json({ error: "Locality not found" });
      }

      const country = allCountries.find(c => c.id === foundCity.countryId);
      const localityWithDetails = {
        ...foundLocality,
        city: { ...foundCity, country }
      };
      
      res.json(localityWithDetails);
    } catch (error) {
      console.error("Error finding locality by slug:", error);
      res.status(500).json({ error: "Failed to find locality" });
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

  app.get("/api/reviews/city/:cityId", async (req, res) => {
    try {
      const reviews = await storage.getReviewsByCity(req.params.cityId);
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch city reviews" });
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
      
      // Search functionality simplified - only return categories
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

  // Business Management Routes
  app.get("/api/admin/businesses", async (req, res) => {
    try {
      const businesses = await storage.getBusinessesWithCategories();
      res.json(businesses);
    } catch (error) {
      console.error("Error fetching businesses:", error);
      res.status(500).json({ error: "Failed to fetch businesses" });
    }
  });

  app.get("/api/admin/businesses/:id", async (req, res) => {
    try {
      console.log('🔍 [API] Fetching business with ID:', req.params.id);
      const business = await storage.getBusiness(req.params.id);
      console.log('🔍 [API] Storage returned business:', business);
      if (!business) {
        console.log('🔍 [API] Business not found');
        return res.status(404).json({ error: "Business not found" });
      }
      console.log('🔍 [API] Sending business response:', business);
      res.json(business);
    } catch (error) {
      console.error("Error fetching business:", error);
      res.status(500).json({ error: "Failed to fetch business" });
    }
  });

  app.post("/api/admin/businesses", async (req, res) => {
    try {
      const { categories, contacts, ...businessData } = req.body;
      
      let business;
      
      // Update existing business or create new one
      if (businessData.id) {
        business = await storage.updateBusiness(businessData.id, businessData);
        
        // Update categories
        if (categories) {
          await storage.setBusinessCategories(businessData.id, categories);
        }
        
        // Handle contact updates (simplified - delete and recreate)
        if (contacts && contacts.length > 0) {
          // Get existing contacts and delete them
          const existingContacts = await storage.getBusinessContacts(businessData.id);
          for (const contact of existingContacts) {
            await storage.deleteBusinessContact(contact.id);
          }
          
          // Create new contacts
          for (const contact of contacts) {
            const cleanContact = {
              ...contact,
              businessId: businessData.id,
              cityId: contact.cityId && contact.cityId.trim() !== '' ? contact.cityId : null,
              localityId: contact.localityId && contact.localityId.trim() !== '' ? contact.localityId : null,
              countryId: contact.countryId && contact.countryId.trim() !== '' ? contact.countryId : null
            };
            await storage.createBusinessContact(cleanContact);
          }
        }
      } else {
        // Create new business
        business = await storage.createBusiness(businessData);
        
        // Set categories if provided
        if (categories && categories.length > 0) {
          await storage.setBusinessCategories(business.id, categories);
        }
        
        // Create contacts if provided
        if (contacts && contacts.length > 0) {
          for (const contact of contacts) {
            const cleanContact = {
              ...contact,
              businessId: business.id,
              cityId: contact.cityId && contact.cityId.trim() !== '' ? contact.cityId : null,
              localityId: contact.localityId && contact.localityId.trim() !== '' ? contact.localityId : null,
              countryId: contact.countryId && contact.countryId.trim() !== '' ? contact.countryId : null
            };
            await storage.createBusinessContact(cleanContact);
          }
        }
      }
      
      // Return complete business with relations
      const completeBusiness = await storage.getBusiness(business.id);
      res.status(businessData.id ? 200 : 201).json(completeBusiness);
    } catch (error) {
      console.error("Error saving business:", error);
      res.status(500).json({ error: "Failed to save business" });
    }
  });

  app.put("/api/admin/businesses/:id", async (req, res) => {
    try {
      const { categories, contacts, ...businessData } = req.body;
      
      // Update business
      const business = await storage.updateBusiness(req.params.id, businessData);
      if (!business) {
        return res.status(404).json({ error: "Business not found" });
      }
      
      // Update categories if provided
      if (categories !== undefined) {
        await storage.setBusinessCategories(req.params.id, categories);
      }
      
      // Return complete business with relations
      const completeBusiness = await storage.getBusiness(req.params.id);
      res.json(completeBusiness);
    } catch (error) {
      console.error("Error updating business:", error);
      res.status(500).json({ error: "Failed to update business" });
    }
  });

  app.delete("/api/admin/businesses/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteBusiness(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Business not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting business:", error);
      res.status(500).json({ error: "Failed to delete business" });
    }
  });

  // Business Contact Routes
  app.get("/api/admin/businesses/:businessId/contacts", async (req, res) => {
    try {
      const contacts = await storage.getBusinessContacts(req.params.businessId);
      res.json(contacts);
    } catch (error) {
      console.error("Error fetching business contacts:", error);
      res.status(500).json({ error: "Failed to fetch business contacts" });
    }
  });

  app.post("/api/admin/businesses/:businessId/contacts", async (req, res) => {
    try {
      const contact = await storage.createBusinessContact({
        ...req.body,
        businessId: req.params.businessId
      });
      res.status(201).json(contact);
    } catch (error) {
      console.error("Error creating business contact:", error);
      res.status(500).json({ error: "Failed to create business contact" });
    }
  });

  app.put("/api/admin/business-contacts/:id", async (req, res) => {
    try {
      const contact = await storage.updateBusinessContact(req.params.id, req.body);
      if (!contact) {
        return res.status(404).json({ error: "Business contact not found" });
      }
      res.json(contact);
    } catch (error) {
      console.error("Error updating business contact:", error);
      res.status(500).json({ error: "Failed to update business contact" });
    }
  });

  app.delete("/api/admin/business-contacts/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteBusinessContact(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Business contact not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting business contact:", error);
      res.status(500).json({ error: "Failed to delete business contact" });
    }
  });

  // Object Storage Routes
  app.get("/objects/:objectPath(*)", async (req, res) => {
    try {
      const objectStorageService = new ObjectStorageService();
      const objectFile = await objectStorageService.getObjectEntityFile(req.path);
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
    try {
      const objectStorageService = new ObjectStorageService();
      const uploadURL = await objectStorageService.getObjectEntityUploadURL();
      res.json({ uploadURL });
    } catch (error) {
      console.error("Error getting upload URL:", error);
      res.status(500).json({ error: "Failed to get upload URL" });
    }
  });

  app.put("/api/profile-images", async (req, res) => {
    try {
      if (!req.body.profileImageURL) {
        return res.status(400).json({ error: "profileImageURL is required" });
      }

      const objectStorageService = new ObjectStorageService();
      const objectPath = objectStorageService.normalizeObjectEntityPath(req.body.profileImageURL);
      
      res.status(200).json({ objectPath });
    } catch (error) {
      console.error("Error setting profile image:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
