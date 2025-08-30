# Overview

BarkClone is a streamlined service marketplace platform focused on connecting customers with service categories and facilitating lead generation. Its primary purpose is to enable service discovery through dynamic category browsing, location-based search, and quote request management. The platform has been simplified to focus on marketplace functionality without professional registration, creating a lean system for service category management, location data, and customer lead collection. The business vision is to become a leading marketplace directory enhanced by robust SEO, dynamic content management, and seamless user experience for service discovery.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript, utilizing Vite for fast development and optimized builds.
- **Routing**: Wouter, a lightweight client-side router.
- **State Management**: TanStack Query (React Query) handles server state, data fetching, and caching.
- **UI Framework**: Shadcn/ui components built on Radix UI primitives, styled with Tailwind CSS.
- **Form Management**: React Hook Form for form handling, with Zod for validation.
- **SEO Implementation**: Dynamic meta tags, Open Graph, Twitter Cards, and JSON-LD structured data via a reusable `useSEO` hook.
- **Design Principles**: Focus on modern grid layouts, gradient backgrounds, glassmorphism cards, full-width sections, and clear visual separation for improved UX.
- **Key Features**:
    - Dynamic City Pages with integrated localities and dynamic linking.
    - Comprehensive SEO across all pages (country, category, city, landing).
    - Dynamic Review System with smart auto-hide logic and API integration.
    - Database-driven Popular Categories system with admin management.
    - Extensive category expansion based on a 2,551-line document, totaling 40+ major and 570+ subcategories.
    - Streamlined marketplace without professional registration for simplified lead generation.
    - Focus on service discovery and customer quote requests without provider management.
    - Optimized Service Selection Interface with single category selection and intelligent autocomplete.
    - Automatic Country Detection and Redirect with a fallback country selection popup.
    - Dynamic Explore Menu and clean URL structures.
- Feature Image Upload System with object storage integration for all entities (countries, cities, localities, categories).
- SVG Icon Support for subcategories with inline SVG editor in admin panel.
- Global Search Functionality in admin panel for both locations (cities/localities) and categories (parent/subcategories) with hierarchical display.

## Backend Architecture
- **Runtime**: Node.js with Express.js framework.
- **Language**: TypeScript with ESNext modules.
- **Database**: PostgreSQL, managed with Drizzle ORM for type-safe operations.
- **Schema Management**: Drizzle Kit for migrations.
- **Session Storage**: PostgreSQL-based session storage using `connect-pg-simple`.
- **API Design**: RESTful API with structured error handling and request logging.
- **Admin Panel**: Streamlined admin management system with CRUD operations for countries, cities, localities, categories, reviews, and contact leads. Removed professionals management functionality to focus on marketplace content and lead generation.
- **Data Management**: Integration with PostgreSQL for all data, replacing in-memory storage.
- **Geographic Data**: Comprehensive location data import including 5 countries, 28 cities, and 124 localities.

## Database Design
- **Core Tables**: Users, Service Categories (hierarchical), Reviews, Quotes, and Contact Leads. Removed professionals table to simplify the platform architecture.
- **Validation**: Drizzle-Zod integration for runtime schema validation.
- **Optimization**: Simplified schema focused on marketplace content management and customer lead generation without professional provider complexity.

## Development Infrastructure
- **Development Server**: Vite dev server with HMR.
- **Static File Serving**: Express serves Vite-built assets in production.
- **Error Handling**: Centralized error handling.
- **Path Resolution**: TypeScript path mapping for clean imports.

# External Dependencies

- **Database**: Neon PostgreSQL serverless database (`@neondatabase/serverless`).
- **UI Components**: Radix UI primitive collection.
- **Icons**: Lucide React icons and React Icons.
- **Fonts**: Google Fonts (Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter).
- **Styling**: Tailwind CSS with custom design system.

# Recent Changes

## August 2025 - Business Edit Form Resolution
- **Critical Bug Fix**: Resolved business edit form data population issue where forms displayed empty fields despite successful API calls
- **API Response Handling**: Fixed frontend data parsing - apiRequest returns Response objects that require .json() parsing
- **Form State Management**: Corrected form initialization and state updates to properly handle business data
- **Data Flow Debugging**: Implemented comprehensive debugging system to track data from database → storage → API → frontend
- **Code Cleanup**: Removed debug logging and restored clean, production-ready code

## August 2025 - Complete Business Management System
- **Comprehensive Business CRUD Operations**: Implemented full business management system with database schema, API endpoints, and admin interface
- **Advanced Category Search**: Optimized category selection with search-as-you-type functionality displaying relevant results from 562+ categories
- **File Upload Integration**: Added profile picture upload using ObjectUploader component with object storage backend
- **Cascading Location Dropdowns**: Implemented Country → City → Locality selection with proper filtering and validation
- **Form Validation & Error Handling**: Added comprehensive form validation with proper error messages and user feedback
- **Database Relations**: Created proper business-category and business-contact relationship tables with full CRUD support
- **API Bug Fixes**: Resolved critical HTTP method parameter ordering issue in apiRequest function calls
- **Performance Optimization**: Implemented lazy loading for categories - only search when user types, preventing initial load of all 562 categories

## January 2025 - Location-Aware Service Marketplace
- **Advanced Location Detection**: Implemented intelligent location detection system with automatic city detection using browser geolocation and IP-based fallback
- **Smart Location Selector**: Created location selector in header with autocomplete search, recent locations, and trending areas
- **Database-Driven Search**: Added comprehensive location search API with debounced autocomplete that queries both cities and localities from PostgreSQL database
- **Persistent Location Storage**: Implemented localStorage persistence for selected city across user sessions with automatic page refresh on city change
- **Dynamic Content Adaptation**: Homepage content now adapts to selected location with city-specific reviews and popular categories
- **Simplified URL Structure**: Category links follow clean pattern: /{cityName}/{categorySlug}
- **Real-time Search Functionality**: Location search now works seamlessly with database integration, providing instant results for cities and localities with proper country information and display formatting

## January 2025 - Ultra Platform Simplification
- **Major Architectural Change**: Completely removed professionals functionality from the entire system to streamline the platform focus
- **Database Schema**: Removed professionals table, types, and all related database operations 
- **Server Endpoints**: Eliminated all professional-related API routes (/api/professionals, /api/admin/professionals, /api/register-professional)
- **Admin Panel**: Removed professionals management tab, forms, and UI components from admin interface
- **Storage Layer**: Cleaned up storage interface by removing all professional CRUD operations
- **Code Quality**: Fixed syntax errors and removed orphaned professional-related code and variables
- **Frontend Optimization**: Removed all complex location, country, and service browsing functionality
- **Component Cleanup**: Deleted service-detail, landing, country-home, city pages and search/exploration components
- **Simplified Navigation**: Ultra-minimal header with just logo, privacy/terms links, and contact button
- **Platform Focus**: Now purely focused on homepage and static pages with direct contact for lead generation
- **Homepage Redesign**: Replaced complex sections with simple popular categories grid matching user design requirements
- **Category Navigation**: Added city-based category links following pattern: /{cityName}/{categorySlug}