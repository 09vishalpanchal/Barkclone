import type { Express } from "express";
import { FormGenerator } from "./form-generator";
import type { SimpleStorage } from "./storage-simple";

/**
 * Add API endpoints for automatic form generation
 */
export function setupAutoFormRoutes(app: Express, storage: SimpleStorage) {
  
  // Generate form fields for a category automatically
  app.post("/api/admin/categories/:id/generate-form", async (req, res) => {
    try {
      const categoryId = req.params.id;
      const category = await storage.getServiceCategory(categoryId);
      
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }

      // Generate form fields based on category
      const generatedFields = FormGenerator.generateFormFields(category.name, category.description);
      
      // Clear existing fields for this category and add new ones
      await storage.clearLeadFormFields(categoryId);
      
      for (const field of generatedFields) {
        await storage.createLeadFormField({
          ...field,
          categoryId: categoryId
        });
      }

      res.json({ 
        message: "Form generated successfully",
        fieldsGenerated: generatedFields.length,
        fields: generatedFields
      });
    } catch (error) {
      console.error("Error generating form:", error);
      res.status(500).json({ message: "Failed to generate form" });
    }
  });

  // Get form suggestions for a category
  app.get("/api/admin/categories/:id/form-suggestions", async (req, res) => {
    try {
      const categoryId = req.params.id;
      const category = await storage.getServiceCategory(categoryId);
      
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }

      const suggestions = FormGenerator.getSuggestedFields(category.name);
      const generatedFields = FormGenerator.generateFormFields(category.name, category.description);
      
      res.json({
        category: category.name,
        suggestions,
        previewFields: generatedFields
      });
    } catch (error) {
      console.error("Error getting form suggestions:", error);
      res.status(500).json({ message: "Failed to get suggestions" });
    }
  });

  // Batch generate forms for all categories
  app.post("/api/admin/generate-all-forms", async (req, res) => {
    try {
      const categories = await storage.getServiceCategories();
      const results = [];
      
      for (const category of categories) {
        try {
          // Skip if category already has form fields
          const existingFields = await storage.getLeadFormFields(category.id);
          if (existingFields.length > 0) {
            results.push({
              categoryId: category.id,
              categoryName: category.name,
              status: "skipped",
              reason: "Already has form fields"
            });
            continue;
          }

          // Generate form fields
          const generatedFields = FormGenerator.generateFormFields(category.name, category.description);
          
          for (const field of generatedFields) {
            await storage.createLeadFormField({
              ...field,
              categoryId: category.id
            });
          }

          results.push({
            categoryId: category.id,
            categoryName: category.name,
            status: "success",
            fieldsGenerated: generatedFields.length
          });
        } catch (error) {
          results.push({
            categoryId: category.id,
            categoryName: category.name,
            status: "error",
            error: error instanceof Error ? error.message : "Unknown error"
          });
        }
      }

      const successCount = results.filter(r => r.status === "success").length;
      const skippedCount = results.filter(r => r.status === "skipped").length;
      const errorCount = results.filter(r => r.status === "error").length;

      res.json({
        message: `Batch generation completed: ${successCount} generated, ${skippedCount} skipped, ${errorCount} errors`,
        summary: { successCount, skippedCount, errorCount },
        results
      });
    } catch (error) {
      console.error("Error in batch generation:", error);
      res.status(500).json({ message: "Failed to generate forms" });
    }
  });

  // Preview generated form for a category
  app.get("/api/admin/categories/:id/form-preview", async (req, res) => {
    try {
      const categoryId = req.params.id;
      const category = await storage.getServiceCategory(categoryId);
      
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }

      const formSchema = FormGenerator.generateFormSchema(category.name, category.description);
      
      res.json({
        category: {
          id: category.id,
          name: category.name,
          description: category.description
        },
        formSchema,
        generatedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error("Error generating form preview:", error);
      res.status(500).json({ message: "Failed to generate preview" });
    }
  });
}