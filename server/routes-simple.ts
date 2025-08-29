import type { Express } from "express";
import { storage } from "./storage-simple";

// Simple leads API for contact form submissions
export function registerSimpleLeadsRoutes(app: Express) {
  // Create simple lead from contact form
  app.post("/api/simple-leads", async (req, res) => {
    try {
      const { name, email, phone, location, categoryName, source = "contact_form" } = req.body;
      
      if (!name || !email) {
        return res.status(400).json({ message: "Name and email are required" });
      }

      const leadData = {
        categoryId: "general", // Since we don't have specific categories for simple leads
        customerName: name,
        customerEmail: email,
        customerPhone: phone || "",
        location: location || "",
        postcode: "", 
        formData: {
          serviceCategory: categoryName,
          source,
          timestamp: new Date().toISOString()
        },
        status: "new" as const,
        priority: "medium" as const
      };
      
      const lead = await storage.createLead(leadData);
      res.status(201).json(lead);
    } catch (error) {
      console.error("Error creating simple lead:", error);
      res.status(500).json({ message: "Failed to create lead" });
    }
  });

  // Get simple leads for admin
  app.get("/api/simple-leads", async (req, res) => {
    try {
      const leads = await storage.getLeads();
      // Filter to only show simple contact form leads
      const simpleLeads = leads.filter(lead => 
        lead.formData && 
        typeof lead.formData === 'object' && 
        'source' in lead.formData && 
        lead.formData.source === 'contact_form'
      );
      res.json(simpleLeads);
    } catch (error) {
      console.error("Error fetching simple leads:", error);
      res.status(500).json({ message: "Failed to fetch leads" });
    }
  });

  // Update lead status
  app.patch("/api/simple-leads/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const lead = await storage.updateLead(id, { status });
      res.json(lead);
    } catch (error) {
      console.error("Error updating simple lead status:", error);
      res.status(500).json({ message: "Failed to update lead status" });
    }
  });
}