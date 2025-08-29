# Overview

BarkClone is a service marketplace platform that connects customers with local service professionals across multiple categories. The platform allows customers to search for professionals, request quotes, and leave reviews, while enabling service providers to showcase their services and manage their business profiles. It's built as a full-stack web application with a modern React frontend and Express.js backend.

## Recent Changes (August 29, 2025)
- **Successfully Integrated Database Storage**: Switched from in-memory to PostgreSQL database storage for all data
  - Admin panel now displays live database data instead of sample data
  - Fixed category API to read from database with proper hierarchical relationships
  - Disabled automatic sample data seeding to preserve user-added categories
- **Complete Category Structure Implementation**: Added comprehensive category hierarchy with 10 parent categories and 300+ subcategories total
- **Optimized Codebase - Removed Dynamic Form System**: Converted complex dynamic form system to simple static contact form
  - Removed leadFormFields table and all related dynamic form logic
  - Simplified lead popup to static contact form with 4 basic fields (Name, Email, Phone, Location)
  - Deleted DynamicQuoteForm component and replaced with SimpleContactForm
  - Removed all form field API endpoints and storage methods
  - Fixed lead popup close button functionality with proper dialog controls
  - Significantly improved code maintainability and performance
- **Database Cleanup - Removed Unused Tables**: Dropped professionals, reviews, quotes tables to optimize database
  - Removed all related API endpoints and storage methods for professionals, reviews, quotes
  - Cleaned up unused component imports and routes from frontend
  - Removed unused admin pages and components 
  - Optimized codebase by removing 200+ lines of unused code
  - Database now focuses purely on lead generation with essential tables only
  - Design & Web (25 subcategories): 3D Modeling, Animation, Brand Design, Web Development, UX/UI Design, etc.
  - Swimming Pools & Hot Tubs (7 subcategories): Pool Installation, Hot Tub Repair, Sauna Installation, etc.
  - Academic Lessons (34 subcategories): Tutoring for Math, Science, Languages, Test Prep, etc.
  - Music Services (25 subcategories): Live bands, DJs, Entertainment for all music genres
  - Locksmith, Security & Fire Safety (13 subcategories): Security systems, Fire safety, Access control
  - Specialist Tradesmen (35 subcategories): Specialized construction and restoration services
  - Performance Arts Lessons (42 subcategories): Music lessons, Dance classes, Acting instruction
  - General Accounting (8 subcategories): Bookkeeping, Business accounting, Financial services
  - Occupational Lessons (30 subcategories): Professional development, Career training, Skills certification
  - Production (28 subcategories): Photography, Videography, Event production services
  - All categories properly structured with hierarchical parent-child relationships and SEO-friendly slugs
- **Database Preservation**: All category and subcategory data preserved in database per user request
  - Complete category structure maintained with 277 total categories (10 parent + 267 subcategories)
- **Complete Geographic Data Import**: Added comprehensive location data from CSV file
  - 5 countries: Australia, Canada, India, United Kingdom, United States
  - 28 cities across all countries with proper geographic distribution
  - 124 localities covering major neighborhoods and districts for each city
  - Full hierarchical structure (Countries → Cities → Localities) now populated and ready for marketplace functionality
- **Completed Lead Form Removal**: Successfully removed all lead form functionality from admin panel per user request
  - Completely removed popup leads section including renderLeads function, dashboard stats, menu items, and all related components
  - Removed "Manage Lead Form" functionality from admin category and subcategory sections including buttons and dialog components
  - Cleaned up Lead Form Builder Dialog component and all associated state management functions (addFormField, updateFormField, removeFormField, setExpandedField, saveLeadForm)
  - Eliminated all LSP errors by removing unused leadFormDialog state variables and function references
  - Admin panel now focuses purely on content management (countries, cities, categories) and professional directory management
- **Fixed Critical Lead Form Submission Bug**: Resolved issue where frontend form submissions were creating blank entries in admin panel
  - Updated backend API endpoints (/api/leads and /api/leads/incomplete) to properly transform nested contactInfo data structure
  - Fixed data mapping between frontend form (contactInfo.name) and admin panel expectations (customerName)
  - Added comprehensive sample lead data with realistic customer information across multiple service categories
  - Enhanced admin panel to display complete customer details: names, emails, phones, locations, service requests
- **Complete Rich Text Editor Integration**: Implemented RichTextEditor across all admin forms with formatting capabilities
- **Consistent Data Schema**: Updated leads table schema to use flat structure (customerName, customerEmail, customerPhone) matching admin panel expectations

## Previous Changes (August 28, 2025)
- **Automatic Country Detection & Redirect**: Implemented seamless country detection on homepage with automatic redirect to country-specific pages (/ca, /uk, /us format)
- **Country Selection Popup**: Added fallback popup for undetected countries with manual selection option
- **Dynamic Explore Menu**: Made navigation menu completely country-specific with database-driven categories and smart fallbacks
- **Clean URL Structure**: Removed "location" string from URLs, using /ca/business instead of /location/ca/business
- **Enhanced Footer**: Country selector with proper dark theme styling and improved UX
- **Header Search**: Updated placeholder text to "Search for services..." for better clarity
- **Complete Admin Panel Implementation**: Built comprehensive admin management system with sidebar navigation
- **Hierarchical Data Management**: Full CRUD operations for Countries → Cities → Localities and Parent Categories → Child Categories
- **Dynamic Lead Form Builder**: Complete form builder for each category with side-by-side layout and real-time preview
- **Complete Leads Management System**: Simplified leads dashboard with stats widgets and filtering

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite for development and building
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack Query (React Query) for server state management and API caching
- **UI Framework**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Form Management**: React Hook Form with Zod for validation
- **Build System**: Vite with custom configuration for development and production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESNext modules
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple
- **API Design**: RESTful API with structured error handling and request logging middleware

## Database Design
- **Users Table**: Stores user accounts with role-based access (customers vs professionals)
- **Professionals Table**: Extended profile information for service providers including business details, rates, and verification status
- **Service Categories Table**: Hierarchical service organization with slugs for SEO-friendly URLs
- **Reviews Table**: Customer feedback system with ratings and comments
- **Quotes Table**: Quote request and management system linking customers to professionals
- **Data Validation**: Drizzle-Zod integration for runtime schema validation

## Development Infrastructure
- **Development Server**: Vite dev server with HMR (Hot Module Replacement)
- **Static File Serving**: Express serves Vite-built assets in production
- **Error Handling**: Centralized error handling with custom error overlay in development
- **Path Resolution**: TypeScript path mapping for clean imports (@/ for client, @shared for shared code)

## External Dependencies

- **Database**: Neon PostgreSQL serverless database (@neondatabase/serverless)
- **UI Components**: Comprehensive Radix UI primitive collection for accessible components
- **Icons**: Lucide React icons and React Icons for social media
- **Fonts**: Google Fonts (Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter)
- **Development Tools**: Replit-specific plugins for development environment integration
- **Styling**: Tailwind CSS with custom design system and CSS variables for theming