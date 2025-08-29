# Overview

BarkClone is a service marketplace platform that connects customers with local service professionals across multiple categories. The platform allows customers to search for professionals, request quotes, and leave reviews, while enabling service providers to showcase their services and manage their business profiles. It's built as a full-stack web application with a modern React frontend and Express.js backend.

## Recent Changes (August 29, 2025)
- **MAJOR: Advanced Form System Implementation**: Built complete Bark.com-style conditional form system with sophisticated features
  - Created FormEngine class for dynamic conditional logic processing (show/hide/append questions based on answers)
  - Implemented AdvancedQuoteForm component with multi-step progression, smart progress calculation, and auto-save
  - Enhanced database schema with rules, validation, and conditional field support
  - Added comprehensive form builder (EnhancedFormBuilder) with visual rule editor
  - Created API endpoints for advanced form management (/api/categories/:id/advanced-form-fields)
  - Built working Bark.com roofing example with real conditional questioning (repair reasons show when repair selected)
  - Smart progress calculation: (step progress × 60%) + (answer completion × 40%)
  - Form state persistence with localStorage and exit confirmation dialogs
  - Custom field validation including UK postcode pattern matching
  - Complete demo available at /bark-demo route
- **Fixed Critical Lead Form Submission Bug**: Resolved issue where frontend form submissions were creating blank entries in admin panel
  - Updated backend API endpoints (/api/leads and /api/leads/incomplete) to properly transform nested contactInfo data structure
  - Fixed data mapping between frontend form (contactInfo.name) and admin panel expectations (customerName)
  - Added comprehensive sample lead data with realistic customer information across multiple service categories
  - Enhanced admin panel to display complete customer details: names, emails, phones, locations, service requests
- **Complete Rich Text Editor Integration**: Implemented RichTextEditor across all admin forms with formatting capabilities
- **Enhanced Popup Leads Management**: Fixed leads display system with proper customer data mapping and detailed popup view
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