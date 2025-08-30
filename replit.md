# Overview

BarkClone is a service marketplace platform designed to connect customers with local service professionals across various categories. Its primary purpose is to facilitate the discovery of services, enable quote requests, and manage reviews for customers, while empowering service providers to showcase their offerings and manage their profiles. The platform aims to be a comprehensive solution for service transactions, built as a full-stack web application. The business vision is to become a leading marketplace by offering a wide range of professional services, enhanced by robust SEO, dynamic content management, and a seamless user experience.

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
    - Complete Professional Registration System with a 4-step signup flow and marketing sections.
    - Enhanced Professional Landing Experience mimicking Bark.com's marketing flow.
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
- **Admin Panel**: Comprehensive admin management system with CRUD operations for countries, cities, localities, and categories, plus dynamic lead form builder and leads management.
- **Data Management**: Integration with PostgreSQL for all data, replacing in-memory storage.
- **Geographic Data**: Comprehensive location data import including 5 countries, 28 cities, and 124 localities.

## Database Design
- **Core Tables**: Users, Professionals, Service Categories (hierarchical), Reviews, and Quotes.
- **Validation**: Drizzle-Zod integration for runtime schema validation.
- **Optimization**: Focus on essential tables for lead generation.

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