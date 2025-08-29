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
  type LeadFormField,
  type InsertLeadFormField,
  type Lead,
  type InsertLead,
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
  private leadFormFields: LeadFormField[] = [];
  private leads: Lead[] = [];
  private contactLeads: Map<string, ContactLead> = new Map();

  constructor() {
    this.initializeData();
    this.seedFormFields();
    this.seedProfessionals();
    this.seedSampleLeads();
  }

  private initializeData() {
    // Initialize sample countries
    const usaId = randomUUID();
    const indiaId = randomUUID();
    const ukId = randomUUID();
    const canadaId = randomUUID();
    const australiaId = randomUUID();
    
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
      code: "uk",
      isActive: true,
      createdAt: new Date()
    });

    this.countries.set(canadaId, {
      id: canadaId,
      name: "Canada",
      code: "ca",
      isActive: true,
      createdAt: new Date()
    });

    this.countries.set(australiaId, {
      id: australiaId,
      name: "Australia",
      code: "au",
      isActive: true,
      createdAt: new Date()
    });

    // Initialize sample cities
    const newYorkId = randomUUID();
    const losAngelesId = randomUUID();
    const chicagoId = randomUUID();
    const delhiId = randomUUID();
    const mumbaiId = randomUUID();
    const bangaloreId = randomUUID();
    const londonId = randomUUID();
    const manchesterId = randomUUID();
    const birminghamId = randomUUID();
    const torontoId = randomUUID();
    const vancouverId = randomUUID();
    const sydneyId = randomUUID();
    const melbourneId = randomUUID();
    
    // USA Cities
    this.cities.set(newYorkId, {
      id: newYorkId,
      name: "New York",
      countryId: usaId,
      isActive: true,
      createdAt: new Date()
    });

    this.cities.set(losAngelesId, {
      id: losAngelesId,
      name: "Los Angeles",
      countryId: usaId,
      isActive: true,
      createdAt: new Date()
    });

    this.cities.set(chicagoId, {
      id: chicagoId,
      name: "Chicago",
      countryId: usaId,
      isActive: true,
      createdAt: new Date()
    });

    // India Cities
    this.cities.set(delhiId, {
      id: delhiId,
      name: "Delhi",
      countryId: indiaId,
      isActive: true,
      createdAt: new Date()
    });

    this.cities.set(mumbaiId, {
      id: mumbaiId,
      name: "Mumbai",
      countryId: indiaId,
      isActive: true,
      createdAt: new Date()
    });

    this.cities.set(bangaloreId, {
      id: bangaloreId,
      name: "Bangalore",
      countryId: indiaId,
      isActive: true,
      createdAt: new Date()
    });

    // UK Cities
    this.cities.set(londonId, {
      id: londonId,
      name: "London",
      countryId: ukId,
      isActive: true,
      createdAt: new Date()
    });

    this.cities.set(manchesterId, {
      id: manchesterId,
      name: "Manchester",
      countryId: ukId,
      isActive: true,
      createdAt: new Date()
    });

    this.cities.set(birminghamId, {
      id: birminghamId,
      name: "Birmingham",
      countryId: ukId,
      isActive: true,
      createdAt: new Date()
    });

    // Canada Cities
    this.cities.set(torontoId, {
      id: torontoId,
      name: "Toronto",
      countryId: canadaId,
      isActive: true,
      createdAt: new Date()
    });

    this.cities.set(vancouverId, {
      id: vancouverId,
      name: "Vancouver",
      countryId: canadaId,
      isActive: true,
      createdAt: new Date()
    });

    // Australia Cities
    this.cities.set(sydneyId, {
      id: sydneyId,
      name: "Sydney",
      countryId: australiaId,
      isActive: true,
      createdAt: new Date()
    });

    this.cities.set(melbourneId, {
      id: melbourneId,
      name: "Melbourne",
      countryId: australiaId,
      isActive: true,
      createdAt: new Date()
    });

    // Initialize sample localities
    const manhattanId = randomUUID();
    const brooklynId = randomUUID();
    const queensId = randomUUID();
    const hollywoodId = randomUUID();
    const beverlyHillsId = randomUUID();
    const loopId = randomUUID();
    const lincolnParkId = randomUUID();
    const connaughtPlaceId = randomUUID();
    const karolBaghId = randomUUID();
    const bandrId = randomUUID();
    const andheriId = randomUUID();
    const koramangalaId = randomUUID();
    const whitefieldId = randomUUID();
    const westEndId = randomUUID();
    const canaryWharfId = randomUUID();
    const northernQuarterId = randomUUID();
    const deansGateId = randomUUID();
    const edgbastonId = randomUUID();
    const bullRingId = randomUUID();
    const downtownTorontoId = randomUUID();
    const yorkvilleId = randomUUID();
    const downtownVancId = randomUUID();
    const kitsilanoId = randomUUID();
    const cbdSydneyId = randomUUID();
    const bondiId = randomUUID();
    const cbdMelbId = randomUUID();
    const southYarraId = randomUUID();

    // New York Localities
    this.localities.set(manhattanId, {
      id: manhattanId,
      name: "Manhattan",
      cityId: newYorkId,
      isActive: true,
      createdAt: new Date()
    });

    this.localities.set(brooklynId, {
      id: brooklynId,
      name: "Brooklyn",
      cityId: newYorkId,
      isActive: true,
      createdAt: new Date()
    });

    this.localities.set(queensId, {
      id: queensId,
      name: "Queens",
      cityId: newYorkId,
      isActive: true,
      createdAt: new Date()
    });

    // Los Angeles Localities
    this.localities.set(hollywoodId, {
      id: hollywoodId,
      name: "Hollywood",
      cityId: losAngelesId,
      isActive: true,
      createdAt: new Date()
    });

    this.localities.set(beverlyHillsId, {
      id: beverlyHillsId,
      name: "Beverly Hills",
      cityId: losAngelesId,
      isActive: true,
      createdAt: new Date()
    });

    // Chicago Localities
    this.localities.set(loopId, {
      id: loopId,
      name: "The Loop",
      cityId: chicagoId,
      isActive: true,
      createdAt: new Date()
    });

    this.localities.set(lincolnParkId, {
      id: lincolnParkId,
      name: "Lincoln Park",
      cityId: chicagoId,
      isActive: true,
      createdAt: new Date()
    });

    // Delhi Localities
    this.localities.set(connaughtPlaceId, {
      id: connaughtPlaceId,
      name: "Connaught Place",
      cityId: delhiId,
      isActive: true,
      createdAt: new Date()
    });

    this.localities.set(karolBaghId, {
      id: karolBaghId,
      name: "Karol Bagh",
      cityId: delhiId,
      isActive: true,
      createdAt: new Date()
    });

    // Mumbai Localities
    this.localities.set(bandrId, {
      id: bandrId,
      name: "Bandra",
      cityId: mumbaiId,
      isActive: true,
      createdAt: new Date()
    });

    this.localities.set(andheriId, {
      id: andheriId,
      name: "Andheri",
      cityId: mumbaiId,
      isActive: true,
      createdAt: new Date()
    });

    // Bangalore Localities
    this.localities.set(koramangalaId, {
      id: koramangalaId,
      name: "Koramangala",
      cityId: bangaloreId,
      isActive: true,
      createdAt: new Date()
    });

    this.localities.set(whitefieldId, {
      id: whitefieldId,
      name: "Whitefield",
      cityId: bangaloreId,
      isActive: true,
      createdAt: new Date()
    });

    // London Localities
    this.localities.set(westEndId, {
      id: westEndId,
      name: "West End",
      cityId: londonId,
      isActive: true,
      createdAt: new Date()
    });

    this.localities.set(canaryWharfId, {
      id: canaryWharfId,
      name: "Canary Wharf",
      cityId: londonId,
      isActive: true,
      createdAt: new Date()
    });

    // Manchester Localities
    this.localities.set(northernQuarterId, {
      id: northernQuarterId,
      name: "Northern Quarter",
      cityId: manchesterId,
      isActive: true,
      createdAt: new Date()
    });

    this.localities.set(deansGateId, {
      id: deansGateId,
      name: "Deansgate",
      cityId: manchesterId,
      isActive: true,
      createdAt: new Date()
    });

    // Birmingham Localities
    this.localities.set(edgbastonId, {
      id: edgbastonId,
      name: "Edgbaston",
      cityId: birminghamId,
      isActive: true,
      createdAt: new Date()
    });

    this.localities.set(bullRingId, {
      id: bullRingId,
      name: "Bull Ring",
      cityId: birminghamId,
      isActive: true,
      createdAt: new Date()
    });

    // Toronto Localities
    this.localities.set(downtownTorontoId, {
      id: downtownTorontoId,
      name: "Downtown Toronto",
      cityId: torontoId,
      isActive: true,
      createdAt: new Date()
    });

    this.localities.set(yorkvilleId, {
      id: yorkvilleId,
      name: "Yorkville",
      cityId: torontoId,
      isActive: true,
      createdAt: new Date()
    });

    // Vancouver Localities
    this.localities.set(downtownVancId, {
      id: downtownVancId,
      name: "Downtown Vancouver",
      cityId: vancouverId,
      isActive: true,
      createdAt: new Date()
    });

    this.localities.set(kitsilanoId, {
      id: kitsilanoId,
      name: "Kitsilano",
      cityId: vancouverId,
      isActive: true,
      createdAt: new Date()
    });

    // Sydney Localities
    this.localities.set(cbdSydneyId, {
      id: cbdSydneyId,
      name: "Sydney CBD",
      cityId: sydneyId,
      isActive: true,
      createdAt: new Date()
    });

    this.localities.set(bondiId, {
      id: bondiId,
      name: "Bondi",
      cityId: sydneyId,
      isActive: true,
      createdAt: new Date()
    });

    // Melbourne Localities
    this.localities.set(cbdMelbId, {
      id: cbdMelbId,
      name: "Melbourne CBD",
      cityId: melbourneId,
      isActive: true,
      createdAt: new Date()
    });

    this.localities.set(southYarraId, {
      id: southYarraId,
      name: "South Yarra",
      cityId: melbourneId,
      isActive: true,
      createdAt: new Date()
    });

    // Initialize comprehensive service categories with forms
    this.initializeServiceCategories();
  }

  private seedProfessionals() {
    // Get some city and category IDs for reference
    const cities = Array.from(this.cities.values());
    const categories = Array.from(this.serviceCategories.values());
    
    const newYork = cities.find(c => c.name === "New York");
    const london = cities.find(c => c.name === "London");
    const toronto = cities.find(c => c.name === "Toronto");
    const sydney = cities.find(c => c.name === "Sydney");
    const losAngeles = cities.find(c => c.name === "Los Angeles");
    
    const plumbingCategory = categories.find(c => c.name === "Plumbing");
    const accountingCategory = categories.find(c => c.name === "Accounting");
    const electricalCategory = categories.find(c => c.name === "Electrical");
    const cleaningCategory = categories.find(c => c.name === "Cleaning");
    const homeImprovementCategory = categories.find(c => c.name === "Home Improvement");

    // Create sample users and professionals
    const professionals = [
      {
        user: {
          firstName: "John",
          lastName: "Smith",
          email: "john.smith@example.com",
          phone: "+1-555-0101"
        },
        professional: {
          businessName: "Smith Plumbing Services",
          bio: "Licensed plumber with 15+ years of experience. Specializing in residential and commercial plumbing repairs, installations, and emergency services.",
          hourlyRate: 85,
          experienceYears: 15,
          isVerified: true,
          rating: 4.8,
          reviewCount: 127,
          phone: "+1-555-0101",
          location: newYork?.name || "New York",
          serviceCategory: plumbingCategory?.name || "Plumbing",
          serviceAreas: ["Manhattan", "Brooklyn", "Queens"]
        }
      },
      {
        user: {
          firstName: "Sarah",
          lastName: "Johnson",
          email: "sarah.johnson@example.com",
          phone: "+1-555-0102"
        },
        professional: {
          businessName: "Johnson Accounting & Tax",
          bio: "Certified Public Accountant providing comprehensive accounting services for small businesses and individuals. Expert in tax preparation and bookkeeping.",
          hourlyRate: 120,
          experienceYears: 12,
          isVerified: true,
          rating: 4.9,
          reviewCount: 89,
          phone: "+1-555-0102",
          location: newYork?.name || "New York",
          serviceCategory: accountingCategory?.name || "Accounting",
          serviceAreas: ["Manhattan", "Bronx", "Staten Island"]
        }
      },
      {
        user: {
          firstName: "Michael",
          lastName: "Thompson",
          email: "mike.thompson@example.com",
          phone: "+44-7700-900123"
        },
        professional: {
          businessName: "Thompson Electrical Solutions",
          bio: "Qualified electrician serving London and surrounding areas. NICEIC registered. Domestic and commercial electrical installations and repairs.",
          hourlyRate: 75,
          experienceYears: 18,
          isVerified: true,
          rating: 4.7,
          reviewCount: 156,
          phone: "+44-7700-900123",
          location: london?.name || "London",
          serviceCategory: electricalCategory?.name || "Electrical",
          serviceAreas: ["Central London", "West London", "South London"]
        }
      },
      {
        user: {
          firstName: "Emily",
          lastName: "Davis",
          email: "emily.davis@example.com",
          phone: "+1-416-555-0103"
        },
        professional: {
          businessName: "Sparkle Clean Services",
          bio: "Professional cleaning services for homes and offices. Eco-friendly products and reliable service. Fully insured and bonded.",
          hourlyRate: 45,
          experienceYears: 8,
          isVerified: true,
          rating: 4.6,
          reviewCount: 203,
          phone: "+1-416-555-0103",
          location: toronto?.name || "Toronto",
          serviceCategory: cleaningCategory?.name || "Cleaning",
          serviceAreas: ["Downtown Toronto", "North York", "Scarborough"]
        }
      },
      {
        user: {
          firstName: "David",
          lastName: "Wilson",
          email: "david.wilson@example.com",
          phone: "+61-2-9555-0104"
        },
        professional: {
          businessName: "Wilson Home Renovations",
          bio: "Complete home renovation and construction services. From kitchen remodels to full house extensions. Licensed builder with 20+ years experience.",
          hourlyRate: 95,
          experienceYears: 22,
          isVerified: true,
          rating: 4.9,
          reviewCount: 78,
          phone: "+61-2-9555-0104",
          location: sydney?.name || "Sydney",
          serviceCategory: homeImprovementCategory?.name || "Home Improvement",
          serviceAreas: ["Sydney CBD", "Eastern Suburbs", "North Shore"]
        }
      },
      {
        user: {
          firstName: "Lisa",
          lastName: "Rodriguez",
          email: "lisa.rodriguez@example.com",
          phone: "+1-323-555-0105"
        },
        professional: {
          businessName: "Rodriguez Electrical & Lighting",
          bio: "Residential and commercial electrical contractor. Specializing in smart home installations, LED lighting, and electrical panel upgrades.",
          hourlyRate: 90,
          experienceYears: 14,
          isVerified: true,
          rating: 4.8,
          reviewCount: 112,
          phone: "+1-323-555-0105",
          location: losAngeles?.name || "Los Angeles",
          serviceCategory: electricalCategory?.name || "Electrical",
          serviceAreas: ["Hollywood", "Beverly Hills", "West Hollywood"]
        }
      },
      {
        user: {
          firstName: "Robert",
          lastName: "Brown",
          email: "robert.brown@example.com",
          phone: "+44-7700-900124"
        },
        professional: {
          businessName: "Brown's Professional Cleaning",
          bio: "Award-winning cleaning service with over 10 years in London. Domestic and commercial cleaning with attention to detail.",
          hourlyRate: 35,
          experienceYears: 11,
          isVerified: false,
          rating: 4.5,
          reviewCount: 87,
          phone: "+44-7700-900124",
          location: london?.name || "London",
          serviceCategory: cleaningCategory?.name || "Cleaning",
          serviceAreas: ["North London", "East London", "Central London"]
        }
      },
      {
        user: {
          firstName: "Jennifer",
          lastName: "Garcia",
          email: "jennifer.garcia@example.com",
          phone: "+1-416-555-0106"
        },
        professional: {
          businessName: "Garcia Financial Services",
          bio: "Personal and business accounting services. Tax preparation, bookkeeping, and financial consulting for small to medium businesses.",
          hourlyRate: 110,
          experienceYears: 16,
          isVerified: true,
          rating: 4.7,
          reviewCount: 94,
          phone: "+1-416-555-0106",
          location: toronto?.name || "Toronto",
          serviceCategory: accountingCategory?.name || "Accounting",
          serviceAreas: ["Downtown Toronto", "Etobicoke", "Mississauga"]
        }
      }
    ];

    // Create users and professionals
    professionals.forEach(profData => {
      const userId = randomUUID();
      const professionalId = randomUUID();
      
      // Create user
      const user: User = {
        id: userId,
        ...profData.user,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      this.users.set(userId, user);
      
      // Create professional
      const professional: Professional = {
        id: professionalId,
        userId: userId,
        ...profData.professional,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      this.professionals.set(professionalId, professional);
    });
  }

  private initializeServiceCategories() {
    // Home Improvement & Construction
    const homeImprovementId = randomUUID();
    this.serviceCategories.set(homeImprovementId, {
      id: homeImprovementId,
      name: "Home Improvement",
      slug: "home-improvement", 
      description: "Professional home improvement and renovation services",
      parentId: null,
      isActive: true,
      createdAt: new Date(),
      formSchema: {
        title: "Tell us about your home improvement project",
        steps: [
          {
            title: "Project Details",
            fields: [
              {
                id: "project_type",
                type: "select",
                label: "What type of project do you need?",
                required: true,
                options: [
                  "Kitchen renovation",
                  "Bathroom renovation", 
                  "Full home renovation",
                  "Room addition",
                  "Basement finishing",
                  "Flooring installation",
                  "Painting",
                  "Other"
                ]
              },
              {
                id: "project_scope",
                type: "select",
                label: "What's the scope of work?",
                required: true,
                options: [
                  "Complete renovation",
                  "Partial renovation",
                  "Repair work",
                  "Installation only",
                  "Design consultation"
                ]
              }
            ]
          },
          {
            title: "Timeline & Budget",
            fields: [
              {
                id: "timeline",
                type: "select",
                label: "When would you like to start?",
                required: true,
                options: [
                  "ASAP",
                  "Within 1 month",
                  "Within 3 months",
                  "Within 6 months",
                  "Just planning/researching"
                ]
              },
              {
                id: "budget",
                type: "select",
                label: "What's your budget range?",
                required: false,
                options: [
                  "Under $5,000",
                  "$5,000 - $15,000",
                  "$15,000 - $50,000",
                  "$50,000 - $100,000",
                  "Over $100,000"
                ]
              },
              {
                id: "description",
                type: "textarea",
                label: "Please describe your project in detail",
                required: true,
                placeholder: "Describe what you want to achieve, any specific requirements, materials, etc."
              }
            ]
          }
        ]
      }
    });

    // Plumbing subcategory
    const plumbingId = randomUUID();
    this.serviceCategories.set(plumbingId, {
      id: plumbingId,
      name: "Plumbing",
      slug: "plumbing",
      description: "Professional plumbing services for repairs and installations",
      parentId: homeImprovementId,
      isActive: true,
      createdAt: new Date(),
      formSchema: {
        title: "What plumbing work do you need?",
        steps: [
          {
            title: "Service Details",
            fields: [
              {
                id: "service_type",
                type: "checkbox",
                label: "What plumbing services do you need?",
                required: true,
                options: [
                  "Fix leak",
                  "Unclog drain",
                  "Install fixtures",
                  "Water heater service",
                  "Pipe repair/replacement",
                  "Bathroom plumbing",
                  "Kitchen plumbing",
                  "Emergency repair"
                ]
              },
              {
                id: "urgency",
                type: "radio",
                label: "How urgent is this?",
                required: true,
                options: [
                  "Emergency (within 24 hours)",
                  "Urgent (within 3 days)",
                  "Normal (within 1 week)",
                  "Not urgent (flexible timing)"
                ]
              },
              {
                id: "description",
                type: "textarea",
                label: "Describe the issue or work needed",
                required: true,
                placeholder: "Please provide details about the plumbing issue or installation needed"
              }
            ]
          }
        ]
      }
    });

    // Electrical subcategory
    const electricalId = randomUUID();
    this.serviceCategories.set(electricalId, {
      id: electricalId,
      name: "Electrical",
      slug: "electrical",
      description: "Licensed electrical services for repairs and installations",
      parentId: homeImprovementId,
      isActive: true,
      createdAt: new Date(),
      formSchema: {
        title: "What electrical work do you need?",
        steps: [
          {
            title: "Service Details",
            fields: [
              {
                id: "service_type",
                type: "select",
                label: "What type of electrical work?",
                required: true,
                options: [
                  "Outlet/switch installation",
                  "Light fixture installation",
                  "Ceiling fan installation",
                  "Electrical panel upgrade",
                  "Wiring repair",
                  "Circuit installation",
                  "Electrical inspection",
                  "Emergency repair"
                ]
              },
              {
                id: "property_type",
                type: "radio",
                label: "Property type",
                required: true,
                options: [
                  "Residential home",
                  "Apartment/condo",
                  "Commercial building",
                  "Industrial facility"
                ]
              }
            ]
          }
        ]
      }
    });

    // Handyman Services
    const handymanId = randomUUID();
    this.serviceCategories.set(handymanId, {
      id: handymanId,
      name: "Handyman Services",
      slug: "handyman",
      description: "General maintenance and repair services for your home",
      parentId: null,
      isActive: true,
      createdAt: new Date(),
      formSchema: {
        title: "What handyman services do you need?",
        steps: [
          {
            title: "Service Details",
            fields: [
              {
                id: "services_needed",
                type: "checkbox",
                label: "What services do you need?",
                required: true,
                options: [
                  "Furniture assembly",
                  "Wall mounting (TV, shelves)",
                  "Basic repairs",
                  "Door/window repair",
                  "Drywall patching",
                  "Painting touch-ups",
                  "Caulking/sealing",
                  "Maintenance tasks"
                ]
              },
              {
                id: "task_description",
                type: "textarea",
                label: "Describe the work needed",
                required: true,
                placeholder: "Please provide details about each task"
              },
              {
                id: "timeline",
                type: "select",
                label: "When do you need this done?",
                required: true,
                options: [
                  "ASAP",
                  "Within 1 week",
                  "Within 2 weeks",
                  "Within 1 month",
                  "Flexible timing"
                ]
              }
            ]
          }
        ]
      }
    });

    // Health & Wellness
    const healthWellnessId = randomUUID();
    this.serviceCategories.set(healthWellnessId, {
      id: healthWellnessId,
      name: "Health & Wellness",
      slug: "health-wellness",
      description: "Professional health and wellness services",
      parentId: null,
      isActive: true,
      createdAt: new Date(),
      formSchema: {
        title: "What health & wellness service do you need?",
        steps: [
          {
            title: "Service Type",
            fields: [
              {
                id: "service_category",
                type: "select",
                label: "What type of service?",
                required: true,
                options: [
                  "Personal training",
                  "Nutrition counseling",
                  "Massage therapy",
                  "Mental health counseling",
                  "Physical therapy",
                  "Yoga instruction",
                  "Life coaching",
                  "Alternative medicine"
                ]
              },
              {
                id: "session_preference",
                type: "radio",
                label: "Session preference",
                required: true,
                options: [
                  "In-person sessions",
                  "Online/virtual sessions",
                  "Either option works"
                ]
              },
              {
                id: "experience_level",
                type: "select",
                label: "Your experience level",
                required: true,
                options: [
                  "Complete beginner",
                  "Some experience",
                  "Intermediate",
                  "Advanced"
                ]
              }
            ]
          }
        ]
      }
    });

    // Personal Training subcategory
    const personalTrainingId = randomUUID();
    this.serviceCategories.set(personalTrainingId, {
      id: personalTrainingId,
      name: "Personal Training",
      slug: "personal-training",
      description: "Certified personal training services",
      parentId: healthWellnessId,
      isActive: true,
      createdAt: new Date(),
      formSchema: {
        title: "Tell us about your fitness goals",
        steps: [
          {
            title: "Goals & Preferences",
            fields: [
              {
                id: "fitness_goals",
                type: "checkbox",
                label: "What are your fitness goals?",
                required: true,
                options: [
                  "Weight loss",
                  "Muscle building",
                  "General fitness",
                  "Sport-specific training",
                  "Injury recovery",
                  "Strength training",
                  "Cardio improvement",
                  "Flexibility/mobility"
                ]
              },
              {
                id: "training_location",
                type: "radio",
                label: "Where would you like to train?",
                required: true,
                options: [
                  "At home",
                  "At a gym",
                  "Outdoor locations",
                  "Online sessions"
                ]
              },
              {
                id: "session_frequency",
                type: "select",
                label: "How often would you like to train?",
                required: true,
                options: [
                  "1 session per week",
                  "2 sessions per week",
                  "3 sessions per week",
                  "4+ sessions per week"
                ]
              }
            ]
          }
        ]
      }
    });

    // Business Services
    const businessServicesId = randomUUID();
    this.serviceCategories.set(businessServicesId, {
      id: businessServicesId,
      name: "Business Services",
      slug: "business-services",
      description: "Professional services for businesses and entrepreneurs",
      parentId: null,
      isActive: true,
      createdAt: new Date(),
      formSchema: {
        title: "What business service do you need?",
        steps: [
          {
            title: "Service Details",
            fields: [
              {
                id: "service_type",
                type: "select",
                label: "What type of business service?",
                required: true,
                options: [
                  "Accounting/bookkeeping",
                  "Legal services",
                  "Marketing/advertising",
                  "Web development",
                  "Graphic design",
                  "Business consulting",
                  "Tax preparation",
                  "HR services"
                ]
              },
              {
                id: "business_size",
                type: "radio",
                label: "Business size",
                required: true,
                options: [
                  "Startup/new business",
                  "Small business (1-10 employees)",
                  "Medium business (11-50 employees)",
                  "Large business (50+ employees)"
                ]
              },
              {
                id: "project_scope",
                type: "textarea",
                label: "Describe your project or needs",
                required: true,
                placeholder: "Please provide details about what you need help with"
              }
            ]
          }
        ]
      }
    });

    // Accounting subcategory
    const accountingId = randomUUID();
    this.serviceCategories.set(accountingId, {
      id: accountingId,
      name: "Accounting",
      slug: "accounting",
      description: "Professional accounting and bookkeeping services",
      parentId: businessServicesId,
      isActive: true,
      createdAt: new Date(),
      formSchema: {
        title: "What accounting services do you need?",
        steps: [
          {
            title: "Service Details",
            fields: [
              {
                id: "services_needed",
                type: "checkbox",
                label: "What services do you need?",
                required: true,
                options: [
                  "Bookkeeping",
                  "Tax preparation",
                  "Financial statements",
                  "Payroll processing",
                  "Business setup",
                  "Audit preparation",
                  "Financial planning",
                  "QuickBooks setup"
                ]
              },
              {
                id: "business_type",
                type: "select",
                label: "Business type",
                required: true,
                options: [
                  "Sole proprietorship",
                  "Partnership",
                  "LLC",
                  "Corporation",
                  "Non-profit",
                  "Personal/individual"
                ]
              },
              {
                id: "frequency",
                type: "radio",
                label: "How often do you need service?",
                required: true,
                options: [
                  "One-time project",
                  "Monthly",
                  "Quarterly",
                  "Annual",
                  "As needed"
                ]
              }
            ]
          }
        ]
      }
    });

    // Education & Tutoring
    const educationId = randomUUID();
    this.serviceCategories.set(educationId, {
      id: educationId,
      name: "Education & Tutoring",
      slug: "education",
      description: "Professional tutoring and educational services",
      parentId: null,
      isActive: true,
      createdAt: new Date(),
      formSchema: {
        title: "What tutoring do you need?",
        steps: [
          {
            title: "Student Details",
            fields: [
              {
                id: "student_level",
                type: "select",
                label: "Student level",
                required: true,
                options: [
                  "Elementary school",
                  "Middle school",
                  "High school",
                  "College/university",
                  "Adult learner",
                  "Test preparation"
                ]
              },
              {
                id: "subjects",
                type: "checkbox",
                label: "What subjects?",
                required: true,
                options: [
                  "Math",
                  "Science",
                  "English/Language Arts",
                  "History/Social Studies",
                  "Foreign Languages",
                  "Computer Science",
                  "Test Prep (SAT/ACT)",
                  "Music",
                  "Art"
                ]
              },
              {
                id: "learning_format",
                type: "radio",
                label: "Learning format preference",
                required: true,
                options: [
                  "In-person tutoring",
                  "Online tutoring",
                  "Either format works"
                ]
              }
            ]
          }
        ]
      }
    });

    // Automotive Services
    const automotiveId = randomUUID();
    this.serviceCategories.set(automotiveId, {
      id: automotiveId,
      name: "Automotive",
      slug: "automotive",
      description: "Professional automotive services and repairs",
      parentId: null,
      isActive: true,
      createdAt: new Date(),
      formSchema: {
        title: "What automotive service do you need?",
        steps: [
          {
            title: "Vehicle & Service Details",
            fields: [
              {
                id: "service_type",
                type: "select",
                label: "What type of service?",
                required: true,
                options: [
                  "General maintenance",
                  "Repair work",
                  "Diagnostic",
                  "Oil change",
                  "Tire service",
                  "Brake service",
                  "Engine repair",
                  "Transmission service"
                ]
              },
              {
                id: "vehicle_info",
                type: "text",
                label: "Vehicle make, model, and year",
                required: true,
                placeholder: "e.g., 2018 Honda Civic"
              },
              {
                id: "issue_description",
                type: "textarea",
                label: "Describe the issue or service needed",
                required: true,
                placeholder: "Please describe any symptoms, noises, or specific work needed"
              }
            ]
          }
        ]
      }
    });

    // Design Services
    const designId = randomUUID();
    this.serviceCategories.set(designId, {
      id: designId,
      name: "Design",
      slug: "design",
      description: "Professional design services for various projects",
      parentId: null,
      isActive: true,
      createdAt: new Date(),
      formSchema: {
        title: "What design service do you need?",
        steps: [
          {
            title: "Project Details",
            fields: [
              {
                id: "design_type",
                type: "select",
                label: "What type of design?",
                required: true,
                options: [
                  "Logo design",
                  "Website design",
                  "Interior design",
                  "Graphic design",
                  "Brand identity",
                  "Print design",
                  "Product design",
                  "Architectural design"
                ]
              },
              {
                id: "project_scope",
                type: "radio",
                label: "Project scope",
                required: true,
                options: [
                  "New design from scratch",
                  "Redesign existing",
                  "Minor modifications",
                  "Design consultation only"
                ]
              },
              {
                id: "style_preference",
                type: "text",
                label: "Style preferences",
                required: false,
                placeholder: "Describe your preferred style, colors, mood, etc."
              }
            ]
          }
        ]
      }
    });

    // Music Lessons
    const musicId = randomUUID();
    this.serviceCategories.set(musicId, {
      id: musicId,
      name: "Music Lessons",
      slug: "music",
      description: "Professional music instruction for all skill levels",
      parentId: null,
      isActive: true,
      createdAt: new Date(),
      formSchema: {
        title: "What music lessons are you looking for?",
        steps: [
          {
            title: "Lesson Details",
            fields: [
              {
                id: "instrument",
                type: "select",
                label: "What instrument?",
                required: true,
                options: [
                  "Piano/Keyboard",
                  "Guitar (Acoustic)",
                  "Guitar (Electric)",
                  "Violin",
                  "Drums",
                  "Voice/Singing",
                  "Bass Guitar",
                  "Saxophone",
                  "Trumpet",
                  "Other"
                ]
              },
              {
                id: "student_age",
                type: "select",
                label: "Student age",
                required: true,
                options: [
                  "Child (5-12 years)",
                  "Teen (13-17 years)",
                  "Adult (18+ years)"
                ]
              },
              {
                id: "experience_level",
                type: "radio",
                label: "Current skill level",
                required: true,
                options: [
                  "Complete beginner",
                  "Some experience",
                  "Intermediate",
                  "Advanced"
                ]
              },
              {
                id: "lesson_format",
                type: "radio",
                label: "Lesson format preference",
                required: true,
                options: [
                  "In-person lessons",
                  "Online lessons",
                  "Either format works"
                ]
              }
            ]
          }
        ]
      }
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
    return Array.from(this.countries.values());
  }

  async getCountryByCode(code: string): Promise<Country | undefined> {
    const countryArray = Array.from(this.countries.values());
    const country = countryArray.find(c => c.code === code);
    if (country) {
      // Add flag property based on country code
      return {
        ...country,
        flag: this.getFlagEmoji(code)
      } as Country & { flag: string };
    }
    return undefined;
  }

  private getFlagEmoji(countryCode: string): string {
    const flags: Record<string, string> = {
      'us': '🇺🇸',
      'ca': '🇨🇦', 
      'uk': '🇬🇧',
      'in': '🇮🇳',
      'au': '🇦🇺'
    };
    return flags[countryCode] || '🏳️';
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
    let cities = Array.from(this.cities.values());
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
    let localities = Array.from(this.localities.values());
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

  async deleteProfessional(id: string): Promise<boolean> {
    return this.professionals.delete(id);
  }

  async getProfessionals(filters?: { serviceCategory?: string; location?: string; limit?: number }): Promise<ProfessionalWithDetails[]> {
    let professionals = Array.from(this.professionals.values());
    
    if (filters?.limit) {
      professionals = professionals.slice(0, filters.limit);
    }

    return professionals.map(p => {
      const user = this.users.get(p.userId);
      return {
        ...p,
        user: user || {} as User,
        avgRating: p.rating || 4.5,
        reviewCount: p.reviewCount || 0,
        serviceCategories: [],
        location: p.location || "Unknown"
      };
    });
  }

  async getProfessionalsByCategoryAndCountry(categorySlug: string, countryCode: string, limit?: number): Promise<any[]> {
    // This is a simplified implementation - returning mock data for now
    const mockProfessionals = [
      {
        id: "prof1",
        businessName: `${categorySlug} Pro Services`,
        bio: `Professional ${categorySlug} services with 10+ years experience`,
        rating: 4.8,
        reviewCount: 45,
        hourlyRate: 75,
        experience: 10,
        location: `${countryCode.toUpperCase()} - Major City`,
        avatar: "",
        isVerified: true
      },
      {
        id: "prof2", 
        businessName: `Elite ${categorySlug} Solutions`,
        bio: `Expert ${categorySlug} specialist serving the ${countryCode.toUpperCase()} area`,
        rating: 4.9,
        reviewCount: 67,
        hourlyRate: 85,
        experience: 8,
        location: `${countryCode.toUpperCase()} - Metropolitan Area`,
        avatar: "",
        isVerified: true
      }
    ];

    return limit ? mockProfessionals.slice(0, limit) : mockProfessionals;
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

  // Lead Form Fields Management
  async createLeadFormField(data: InsertLeadFormField): Promise<LeadFormField> {
    const field: LeadFormField = {
      id: randomUUID(),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.leadFormFields.push(field);
    return field;
  }

  async getLeadFormFieldsByCategory(categoryId: string): Promise<LeadFormField[]> {
    return this.leadFormFields
      .filter(f => f.categoryId === categoryId && f.isActive)
      .sort((a, b) => (a.orderIndex || 0) - (b.orderIndex || 0));
  }

  async updateLeadFormField(id: string, updates: Partial<InsertLeadFormField>): Promise<LeadFormField> {
    const fieldIndex = this.leadFormFields.findIndex(f => f.id === id);
    if (fieldIndex === -1) {
      throw new Error("Form field not found");
    }

    this.leadFormFields[fieldIndex] = {
      ...this.leadFormFields[fieldIndex],
      ...updates,
      updatedAt: new Date(),
    };

    return this.leadFormFields[fieldIndex];
  }

  async deleteLeadFormField(id: string): Promise<void> {
    const index = this.leadFormFields.findIndex(f => f.id === id);
    if (index === -1) {
      throw new Error("Form field not found");
    }

    this.leadFormFields.splice(index, 1);
  }

  // Leads Management
  async createLead(data: InsertLead): Promise<Lead> {
    const lead: Lead = {
      id: randomUUID(),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.leads.push(lead);
    return lead;
  }

  async getLeads(): Promise<Lead[]> {
    return this.leads.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getLeadsByCategory(categoryId: string): Promise<Lead[]> {
    return this.leads
      .filter(l => l.categoryId === categoryId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async updateLead(id: string, updates: Partial<InsertLead>): Promise<Lead> {
    const leadIndex = this.leads.findIndex(l => l.id === id);
    if (leadIndex === -1) {
      throw new Error("Lead not found");
    }

    this.leads[leadIndex] = {
      ...this.leads[leadIndex],
      ...updates,
      updatedAt: new Date(),
    };

    return this.leads[leadIndex];
  }

  // Seed sample leads for testing
  private seedSampleLeads() {
    // Get some category IDs for realistic leads
    const plumbingCategory = Array.from(this.serviceCategories.values())
      .find(cat => cat.name.toLowerCase().includes('plumbing'));
    const electricalCategory = Array.from(this.serviceCategories.values())
      .find(cat => cat.name.toLowerCase().includes('electrical'));
    
    if (plumbingCategory) {
      this.leads.push({
        id: randomUUID(),
        categoryId: plumbingCategory.id,
        customerName: "Sarah Johnson",
        customerEmail: "sarah.johnson@email.com",
        customerPhone: "+44 20 7946 0958",
        location: "Manchester",
        postcode: "M1 1AA",
        formData: {
          service_type: ["Fix leak", "Pipe repair/replacement"],
          urgency: "Normal (within 1 week)",
          description: "Kitchen sink has been leaking for a few days. Need professional plumber to assess and fix the issue."
        },
        status: "completed",
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      });

      this.leads.push({
        id: randomUUID(),
        categoryId: plumbingCategory.id,
        customerName: "Michael Brown",
        customerEmail: "m.brown@example.com",
        customerPhone: "+44 161 496 0123",
        location: "London",
        postcode: "SW1A 1AA",
        formData: {
          service_type: ["Unclog drain"],
          urgency: "Emergency (within 24 hours)",
          description: "Bathroom drain completely blocked, water not draining at all."
        },
        status: "incomplete",
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
        updatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000)
      });
    }
    
    if (electricalCategory) {
      this.leads.push({
        id: randomUUID(),
        categoryId: electricalCategory.id,
        customerName: "Emma Wilson",
        customerEmail: "emma.wilson@gmail.com",
        customerPhone: "+44 20 8123 4567",
        location: "Birmingham",
        postcode: "B1 1TT",
        formData: {
          service_type: "Light fixture installation",
          property_type: "Residential home",
          description: "Need to install 3 ceiling lights in newly renovated living room."
        },
        status: "completed",
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
        updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
      });

      this.leads.push({
        id: randomUUID(),
        categoryId: electricalCategory.id,
        customerName: "David Thompson",
        customerEmail: "david.t@outlook.com",
        customerPhone: "+44 113 496 7890",
        location: "Leeds",
        postcode: "LS1 3EX",
        formData: {
          service_type: "Outlet/switch installation",
          property_type: "Apartment/condo",
          description: "Need additional power outlets installed in home office area."
        },
        status: "completed",
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
        updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000)
      });
    }

    // Add a lead from the handyman category
    const handymanCategory = Array.from(this.serviceCategories.values())
      .find(cat => cat.name.toLowerCase().includes('handyman'));
    
    if (handymanCategory) {
      this.leads.push({
        id: randomUUID(),
        categoryId: handymanCategory.id,
        customerName: "Lisa Anderson",
        customerEmail: "lisa.anderson@email.co.uk",
        customerPhone: "+44 20 7123 9876",
        location: "Edinburgh",
        postcode: "EH1 1YZ",
        formData: {
          services_needed: ["Furniture assembly", "Wall mounting (TV, shelves)"],
          description: "Need help assembling IKEA wardrobe and mounting 55-inch TV on wall.",
          preferred_time: "Weekends preferred"
        },
        status: "incomplete",
        createdAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
        updatedAt: new Date(Date.now() - 30 * 60 * 1000)
      });
    }
  }

  // Seed sample form fields for testing
  private seedFormFields() {
    // Get plumbing category ID
    const plumbingCategory = Array.from(this.serviceCategories.values())
      .find(cat => cat.name.toLowerCase().includes('plumbing'));
    
    if (plumbingCategory) {
      // Add sample form fields for plumbing
      const fields = [
        {
          id: randomUUID(),
          categoryId: plumbingCategory.id,
          fieldName: "problem_type",
          fieldType: "radio",
          label: "What type of plumbing issue do you have?",
          placeholder: "",
          required: true,
          options: ["Leaky faucet", "Blocked drain", "Toilet repair", "Pipe installation", "Emergency repair"],
          stepNumber: 1,
          orderIndex: 1,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: randomUUID(),
          categoryId: plumbingCategory.id,
          fieldName: "urgency",
          fieldType: "radio",
          label: "How urgent is this repair?",
          placeholder: "",
          required: true,
          options: ["Emergency (within 24 hours)", "Within a few days", "Within a week", "No rush"],
          stepNumber: 2,
          orderIndex: 2,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: randomUUID(),
          categoryId: plumbingCategory.id,
          fieldName: "description",
          fieldType: "textarea",
          label: "Please describe the problem in detail",
          placeholder: "Tell us more about the issue...",
          required: true,
          options: [],
          stepNumber: 3,
          orderIndex: 3,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      this.leadFormFields.push(...fields);
    }
  }

  async seedData(): Promise<void> {
    // Data is already seeded in constructor, this is for API compatibility
    return Promise.resolve();
  }

  // Contact Leads Methods
  async createContactLead(contactLead: any): Promise<any> {
    const id = randomUUID();
    const newContactLead = {
      ...contactLead,
      id,
      status: contactLead.status || "new",
      createdAt: contactLead.createdAt || new Date(),
      updatedAt: contactLead.updatedAt || new Date()
    };
    this.contactLeads.set(id, newContactLead);
    return newContactLead;
  }

  async getContactLeads(filters?: { status?: string }): Promise<any[]> {
    let leads = Array.from(this.contactLeads.values());
    
    if (filters?.status) {
      leads = leads.filter(l => l.status === filters.status);
    }
    
    return leads.sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }

  async getContactLead(id: string): Promise<any | undefined> {
    return this.contactLeads.get(id);
  }

  async updateContactLeadStatus(id: string, status: string): Promise<any | undefined> {
    const lead = this.contactLeads.get(id);
    if (!lead) return undefined;
    
    const updated = { ...lead, status, updatedAt: new Date() };
    this.contactLeads.set(id, updated);
    return updated;
  }

  async deleteContactLead(id: string): Promise<boolean> {
    return this.contactLeads.delete(id);
  }

  // Clear duplicate leads (for testing)
  async clearDuplicateLeads(): Promise<void> {
    // Remove all incomplete leads and keep only completed ones
    const uniqueLeads = new Map<string, Lead>();
    
    // First pass: collect completed leads
    for (const lead of this.leads) {
      if (lead.status === "new" || lead.status === "completed") {
        const key = `${lead.customerEmail}-${lead.categoryId}`;
        if (!uniqueLeads.has(key) || 
            new Date(lead.createdAt).getTime() > new Date(uniqueLeads.get(key)!.createdAt).getTime()) {
          uniqueLeads.set(key, lead);
        }
      }
    }
    
    // Replace leads array with unique completed leads only
    this.leads = Array.from(uniqueLeads.values());
  }

  // Advanced form fields with conditional logic
  async getAdvancedFormFields(categoryId: string): Promise<any[]> {
    const category = this.serviceCategories.get(categoryId);
    if (!category || !category.formSchema) {
      return [];
    }

    // Transform the existing formSchema to advanced form fields format
    const advancedFields: any[] = [];
    let orderIndex = 0;

    if (category.formSchema.steps) {
      category.formSchema.steps.forEach((step, stepIndex) => {
        if (step.fields) {
          step.fields.forEach((field) => {
            advancedFields.push({
              id: field.id,
              categoryId,
              fieldType: field.type,
              fieldName: field.id,
              label: field.label,
              labelExtra: "",
              placeholder: `Enter ${field.label.toLowerCase()}`,
              required: field.required || false,
              options: (field.options || []).map((opt, i) => ({
                id: typeof opt === 'string' ? `option_${i}` : opt,
                label: typeof opt === 'string' ? opt : opt,
                tags: []
              })),
              stepNumber: stepIndex + 1,
              orderIndex: orderIndex++,
              isActive: true,
              isConditional: false,
              rules: [],
              validation: {},
              createdAt: new Date(),
              updatedAt: new Date()
            });
          });
        }
      });
    }

    return advancedFields;
  }

  async saveAdvancedFormFields(categoryId: string, fields: any[]): Promise<any[]> {
    // For this demo, we'll store the enhanced fields in a simple format
    // In a real implementation, these would be saved to database
    const category = this.serviceCategories.get(categoryId);
    if (!category) {
      throw new Error("Category not found");
    }

    // Transform advanced fields back to formSchema format for storage
    const stepGroups: Record<number, any[]> = {};
    fields.forEach(field => {
      const stepNumber = field.stepNumber || 1;
      if (!stepGroups[stepNumber]) {
        stepGroups[stepNumber] = [];
      }
      
      stepGroups[stepNumber].push({
        id: field.fieldName,
        type: field.fieldType,
        label: field.label,
        required: field.required,
        options: field.options?.map((opt: any) => opt.label) || [],
        rules: field.rules || []
      });
    });

    const updatedFormSchema = {
      title: category.formSchema?.title || `${category.name} Requirements`,
      steps: Object.keys(stepGroups)
        .sort((a, b) => parseInt(a) - parseInt(b))
        .map(stepNum => ({
          title: `Step ${stepNum}`,
          fields: stepGroups[parseInt(stepNum)].sort((a, b) => a.orderIndex - b.orderIndex)
        }))
    };

    // Update category with new form schema
    this.serviceCategories.set(categoryId, {
      ...category,
      formSchema: updatedFormSchema,
      updatedAt: new Date()
    });

    return fields.map(field => ({
      ...field,
      id: field.id || randomUUID(),
      createdAt: field.createdAt || new Date(),
      updatedAt: new Date()
    }));
  }
}

export const storage = new SimpleStorage();