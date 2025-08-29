# Overview

BarkClone is a service marketplace platform that connects customers with local service professionals across multiple categories. The platform allows customers to search for professionals, request quotes, and leave reviews, while enabling service providers to showcase their services and manage their business profiles. It's built as a full-stack web application with a modern React frontend and Express.js backend.

## Recent Changes (August 29, 2025)
- **React Hooks Error Resolution**: Fixed critical "Rendered more hooks than during the previous render" error
  - **Proper Hook Structure**: Restructured useSEO hook to always be called (following React rules of hooks)
  - **Conditional Data Handling**: SEO data is now conditionally populated based on data availability
  - **Safe Property Access**: Added comprehensive optional chaining (?.) throughout category pages
  - **Error State Management**: Moved error return statements after hook calls to prevent conditional hook execution
  - **TypeScript Safety**: Fixed all undefined property access errors with proper null-safe patterns
- **Comprehensive SEO Implementation Completed**: Added full search engine optimization across all frontend pages
  - **Dynamic Meta Tags**: Dynamic titles, descriptions, keywords, and canonical URLs based on page content
  - **Open Graph & Twitter Cards**: Complete social media integration with proper og:title, og:description, og:type tags
  - **Structured Data Schema**: JSON-LD markup for organization, breadcrumbs, services, and reviews
  - **SEO Hook (useSEO.ts)**: Reusable React hook managing all SEO metadata with automatic cleanup
  - **Page-Specific SEO**: Country pages, category pages, city pages, and landing page with targeted content
  - **Search Engine Features**: Breadcrumb schema, organization schema, service schema for better search visibility
  - **Professional Landing Page**: Complete SEO-optimized landing page with country selection and service search
- **Complete Dynamic Review System Implementation**: Built comprehensive review system with targeted display across all page types
  - **Dynamic Review Sections**: Country pages (10 reviews), subcategory pages (category-specific), city pages (category + country specific)
  - **Smart Auto-Hide Logic**: Review sections automatically hide when no reviews exist for specific combinations
  - **Modern Grid Layout**: Redesigned with stunning gradient backgrounds, floating particles, and glassmorphism cards
  - **Comprehensive Review Database**: 105+ authentic reviews across all popular categories with country-specific customer names
  - **API Integration**: `/api/reviews/country/{id}`, `/api/reviews/category/{id}/country/{id}` endpoints with efficient filtering
  - **Admin Panel Sync**: Reviews automatically update across all pages when managed through admin interface
  - **Enhanced Design**: Beautiful testimonial cards with verified badges, gradient effects, and smooth animations
- **Dynamic Popular Categories System Completed**: Fully implemented database-driven popular categories with complete admin management
  - **Admin Panel Integration**: Popular column display in subcategory list with visual indicators (yellow badges)
  - **Category Edit Form**: Added popular toggle switch for easy management of popular status
  - **Popular Categories API**: `/api/categories/popular` endpoint serving 15 marked categories
  - **Country Page Enhancement**: Dynamic popular services section displaying 12 categories in 4x3 grid
  - **Browse All Services Section**: Additional 15 popular categories with compact card design and reduced height
  - **Total Popular Showcase**: 27 popular categories displayed across two sections on country pages
- **Massive Category Expansion from Document**: Added comprehensive category structure from 2,551-line document
  - **New Major Categories**: Arts & Crafts Lessons, Business Essentials, HR and Recruitment Services, Sports & Fitness, Children's Entertainment, Craftsmen, Legal, Bricklayer & Stonemason, Food Services, Bathrooms, Design Services, Flooring, Handyman Services, Cleaners and Cleaning Services, Weddings, Financial Planning, Office and Business Services, Insurance Services, Telecommunication Services, Branding, Removals & Property Management, Kitchens
  - **40+ Major Categories Total**: Now covering every professional service sector from creative arts to legal services
  - **572 Total Categories**: Complete marketplace structure with specific service classifications across all sectors (SAFELY PRESERVED IN DATABASE)
  - **Popular Categories Feature**: Added `isPopular` field and marked 15 high-demand subcategories as popular (Web Development, House Cleaning, Wedding Photography, Personal Trainers, Catering, etc.)
  - **Arts & Crafts**: 25+ subcategories including Audio Production, Calligraphy, Drawing, Photography, Pottery, Sculpting
  - **Business Essentials**: 10+ subcategories including Data Analytics, AI/ML, Payroll, Tax services, Statistical Analysis
  - **Sports & Fitness**: 20+ subcategories including Personal Trainers, Martial Arts, Yoga, Swimming, Tennis
  - **Children's Entertainment**: 6 subcategories including Magicians, Face Painting, Bouncy Castle Hire
  - **Craftsmen**: 10+ subcategories including Bespoke Furniture, Cabinetry, General Carpentry
  - **Legal Services**: 5+ subcategories including Civil, Criminal Defense, Divorce, Employment Law
- **Complete Reviews Management System Rebuild**: Completely redesigned review system with streamlined functionality
  - **Simplified Data Structure**: Removed unnecessary fields (Service Name, Customer Location, Display Position) 
  - **Required Fields**: Customer Name*, Rating*, Review Text*, Country*, Category* - all essential data only
  - **Subcategories Only**: Category selection limited to subcategories for precise service classification
  - **Enhanced Table Layout**: Customer | Rating | Country | Category | Status | Actions
  - **Form Validation**: Comprehensive validation ensuring all required fields are completed
  - **Database Optimization**: Dropped unused columns and updated storage queries for performance
- **Complete Professional Registration System**: Built comprehensive 4-step professional signup flow matching Bark.com design
  - Created beautiful marketing sections: hero, features, marketplace stats, customer testimonials, company logos
  - Implemented single category selection with real-time autocomplete search from database subcategories
  - Optimized first section with compact layout and inline search form with embedded "Get started" button
  - Added 2-column popular services grid for better space utilization
  - Maintained complete registration flow: service selection → location → business details → lead maximization
- **Enhanced Professional Landing Experience**: Recreated Bark.com's complete marketing flow before registration
  - Hero section with service selection and trust indicators (Trustpilot rating display)
  - Features section: "Get quality leads", "Win new clients", "Grow your business"
  - Marketplace statistics: 10,000s leads daily, £1M+ business done, 1,000+ services, 500K+ businesses
  - Customer success stories with professional testimonials and video play buttons
  - Company logos section featuring major brands (Capita, Home Office, Deliveroo, Verandi Group)
- **Optimized Service Selection Interface**: Single category selection with intelligent autocomplete
  - Real-time search through 267+ database subcategories with dropdown suggestions
  - Compact popular services grid (8 services in 2x4 layout) with icons and selection states
  - Form validation ensures single service selection before proceeding
  - Click-outside detection for dropdown closure and proper UX handling
- **Successfully Integrated Database Storage**: Switched from in-memory to PostgreSQL database storage for all data
  - Admin panel now displays live database data instead of sample data
  - Fixed category API to read from database with proper hierarchical relationships
  - Disabled automatic sample data seeding to preserve user-added categories
- **Complete Category Structure Implementation**: Added comprehensive category hierarchy with 40+ parent categories and 570+ total categories covering every professional service sector from the marketplace document
- **Database Cleanup - Removed Unused Tables**: Dropped professionals, reviews, quotes tables to optimize database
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
- **Complete Geographic Data Import**: Added comprehensive location data from CSV file
  - 5 countries: Australia, Canada, India, United Kingdom, United States
  - 28 cities across all countries with proper geographic distribution
  - 124 localities covering major neighborhoods and districts for each city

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