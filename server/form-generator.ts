import { randomUUID } from "crypto";
import type { LeadFormField } from "@shared/schema";

interface FormTemplate {
  id: string;
  name: string;
  keywords: string[];
  priority: number;
  fields: Omit<LeadFormField, "id" | "categoryId">[];
}

// Common field templates
const COMMON_FIELDS = {
  projectSize: {
    type: "select" as const,
    fieldName: "project_size",
    label: "What's the size of your project?",
    required: true,
    options: ["Small", "Medium", "Large", "Not sure"]
  },
  timeline: {
    type: "select" as const,
    fieldName: "timeline",
    label: "When do you need this completed?",
    required: true,
    options: ["ASAP", "Within a week", "Within a month", "Within 3 months", "I'm flexible"]
  },
  budget: {
    type: "select" as const,
    fieldName: "budget_range",
    label: "What's your budget range?",
    required: false,
    options: ["Under $500", "$500 - $1,000", "$1,000 - $5,000", "$5,000 - $10,000", "Over $10,000", "Not sure"]
  },
  description: {
    type: "textarea" as const,
    fieldName: "project_description",
    label: "Please describe your project",
    required: true,
    placeholder: "Tell us more about what you need..."
  },
  location_type: {
    type: "radio" as const,
    fieldName: "location_preference",
    label: "Service location preference",
    required: true,
    options: ["At my location", "At service provider's location", "Online/Remote", "Either works"]
  },
  property_type: {
    type: "select" as const,
    fieldName: "property_type",
    label: "Property type",
    required: true,
    options: ["House", "Apartment", "Office", "Commercial building", "Other"]
  },
  urgency: {
    type: "radio" as const,
    fieldName: "urgency",
    label: "How urgent is this?",
    required: true,
    options: ["Emergency", "Urgent", "Standard", "Not urgent"]
  },
  experience_level: {
    type: "select" as const,
    fieldName: "experience_level",
    label: "Experience level required",
    required: true,
    options: ["Beginner friendly", "Intermediate", "Expert required", "Any level"]
  }
};

// Form templates based on service categories
const FORM_TEMPLATES: FormTemplate[] = [
  {
    id: "home_services",
    name: "Home Services",
    keywords: ["plumbing", "electrical", "hvac", "heating", "cooling", "repair", "maintenance", "installation", "handyman", "cleaning"],
    priority: 10,
    fields: [
      COMMON_FIELDS.property_type,
      COMMON_FIELDS.urgency,
      COMMON_FIELDS.description,
      COMMON_FIELDS.timeline,
      COMMON_FIELDS.budget
    ]
  },
  {
    id: "construction",
    name: "Construction & Renovation",
    keywords: ["construction", "renovation", "remodeling", "building", "roofing", "flooring", "painting", "tiling", "carpentry"],
    priority: 9,
    fields: [
      COMMON_FIELDS.project_size,
      COMMON_FIELDS.property_type,
      COMMON_FIELDS.description,
      COMMON_FIELDS.timeline,
      COMMON_FIELDS.budget
    ]
  },
  {
    id: "professional_services",
    name: "Professional Services",
    keywords: ["consulting", "legal", "accounting", "business", "marketing", "design", "web", "software", "photography"],
    priority: 8,
    fields: [
      COMMON_FIELDS.project_size,
      COMMON_FIELDS.experience_level,
      COMMON_FIELDS.location_type,
      COMMON_FIELDS.description,
      COMMON_FIELDS.timeline,
      COMMON_FIELDS.budget
    ]
  },
  {
    id: "education_training",
    name: "Education & Training",
    keywords: ["tutoring", "education", "training", "teaching", "coaching", "lessons", "learning"],
    priority: 8,
    fields: [
      {
        type: "select" as const,
        fieldName: "student_level",
        label: "Student level",
        required: true,
        options: ["Elementary", "Middle School", "High School", "College", "Adult", "Professional"]
      },
      {
        type: "checkbox" as const,
        fieldName: "subjects",
        label: "Subject areas",
        required: true,
        options: ["Math", "Science", "English", "History", "Languages", "Arts", "Music", "Sports", "Technology"]
      },
      COMMON_FIELDS.location_type,
      COMMON_FIELDS.description,
      COMMON_FIELDS.timeline
    ]
  },
  {
    id: "health_wellness",
    name: "Health & Wellness",
    keywords: ["fitness", "health", "medical", "therapy", "massage", "nutrition", "wellness", "personal training"],
    priority: 8,
    fields: [
      {
        type: "select" as const,
        fieldName: "service_type",
        label: "Type of service needed",
        required: true,
        options: ["One-time session", "Ongoing program", "Assessment/Consultation", "Group session", "Not sure"]
      },
      COMMON_FIELDS.location_type,
      COMMON_FIELDS.experience_level,
      COMMON_FIELDS.description,
      COMMON_FIELDS.timeline
    ]
  },
  {
    id: "automotive",
    name: "Automotive Services",
    keywords: ["automotive", "car", "vehicle", "auto", "mechanic", "repair", "maintenance"],
    priority: 9,
    fields: [
      {
        type: "text" as const,
        fieldName: "vehicle_info",
        label: "Vehicle make, model, and year",
        required: true,
        placeholder: "e.g., 2020 Honda Civic"
      },
      {
        type: "select" as const,
        fieldName: "service_type",
        label: "Type of service",
        required: true,
        options: ["Repair", "Maintenance", "Diagnostic", "Installation", "Other"]
      },
      COMMON_FIELDS.urgency,
      COMMON_FIELDS.description,
      COMMON_FIELDS.timeline
    ]
  },
  {
    id: "events_entertainment",
    name: "Events & Entertainment",
    keywords: ["event", "party", "wedding", "entertainment", "catering", "music", "dj", "photography", "planning"],
    priority: 7,
    fields: [
      {
        type: "select" as const,
        fieldName: "event_type",
        label: "Type of event",
        required: true,
        options: ["Wedding", "Birthday party", "Corporate event", "Private party", "Public event", "Other"]
      },
      {
        type: "select" as const,
        fieldName: "guest_count",
        label: "Expected number of guests",
        required: true,
        options: ["Under 25", "25-50", "50-100", "100-200", "200+", "Not sure yet"]
      },
      {
        type: "text" as const,
        fieldName: "event_date",
        label: "Event date",
        required: true,
        placeholder: "When is your event?"
      },
      COMMON_FIELDS.description,
      COMMON_FIELDS.budget
    ]
  },
  {
    id: "default",
    name: "General Service",
    keywords: [],
    priority: 1,
    fields: [
      COMMON_FIELDS.project_size,
      COMMON_FIELDS.description,
      COMMON_FIELDS.timeline,
      COMMON_FIELDS.budget,
      COMMON_FIELDS.location_type
    ]
  }
];

export class FormGenerator {
  /**
   * Generate form fields automatically based on category name and description
   */
  static generateFormFields(categoryName: string, categoryDescription?: string): LeadFormField[] {
    const searchText = `${categoryName} ${categoryDescription || ""}`.toLowerCase();
    
    // Find matching template
    let bestTemplate = FORM_TEMPLATES[FORM_TEMPLATES.length - 1]; // default template
    let bestScore = 0;
    
    for (const template of FORM_TEMPLATES) {
      if (template.keywords.length === 0) continue; // Skip default template in scoring
      
      let score = 0;
      for (const keyword of template.keywords) {
        if (searchText.includes(keyword)) {
          score += template.priority;
        }
      }
      
      if (score > bestScore) {
        bestScore = score;
        bestTemplate = template;
      }
    }
    
    // Generate fields with unique IDs
    return bestTemplate.fields.map((field, index) => ({
      id: randomUUID(),
      categoryId: "", // Will be set when saving
      ...field,
      sortOrder: index
    }));
  }

  /**
   * Generate form schema for a category
   */
  static generateFormSchema(categoryName: string, categoryDescription?: string) {
    const fields = this.generateFormFields(categoryName, categoryDescription);
    
    return {
      title: `Tell us about your ${categoryName.toLowerCase()} project`,
      steps: [
        {
          title: "Project Details",
          fields: fields.map(field => ({
            id: field.fieldName,
            type: field.fieldType,
            label: field.label,
            required: field.required,
            options: field.options,
            placeholder: field.placeholder
          }))
        }
      ]
    };
  }

  /**
   * Update existing category with generated form
   */
  static updateCategoryWithForm(category: any) {
    const formSchema = this.generateFormSchema(category.name, category.description);
    
    return {
      ...category,
      formSchema
    };
  }

  /**
   * Get suggested form fields based on category keywords
   */
  static getSuggestedFields(categoryName: string): string[] {
    const searchText = categoryName.toLowerCase();
    const suggestions: string[] = [];
    
    // Add common suggestions based on category type
    if (searchText.includes("home") || searchText.includes("house") || searchText.includes("repair")) {
      suggestions.push("property_type", "urgency", "timeline");
    }
    
    if (searchText.includes("business") || searchText.includes("professional")) {
      suggestions.push("experience_level", "project_size", "location_preference");
    }
    
    if (searchText.includes("education") || searchText.includes("training")) {
      suggestions.push("student_level", "subjects", "location_preference");
    }
    
    // Always include these common fields
    suggestions.push("project_description", "budget_range");
    
    return [...new Set(suggestions)]; // Remove duplicates
  }
}

export { FORM_TEMPLATES, COMMON_FIELDS };