# Overview

BarkClone is a service marketplace platform that connects customers with local service professionals across multiple categories. The platform allows customers to search for professionals, request quotes, and leave reviews, while enabling service providers to showcase their services and manage their business profiles. It's built as a full-stack web application with a modern React frontend and Express.js backend.

## Recent Changes (August 28, 2025)
- **Complete Admin Panel Implementation**: Built comprehensive admin management system with sidebar navigation (Dashboard, Locations, Categories)
- **Admin Header**: Dedicated admin header with logo and user dropdown (Edit Profile, Change Password, Logout) - separate from main site
- **Hierarchical Data Management**: Full CRUD operations for Countries → Cities → Localities and Parent Categories → Child Categories
- **Dashboard Interface**: Stats overview with quick action cards for easy navigation
- **Clean Navigation**: Breadcrumb navigation and mobile-responsive design
- **URL Structure**: Maintained direct country code URLs (/gb/business format) without header on admin panel
- **Collapsible Sidebar**: Added toggle functionality with smooth animations and tooltips in collapsed state
- **Dynamic Lead Form Builder**: Complete form builder for each category with:
  - Side-by-side layout (fields builder | live preview)
  - Collapsible field settings with expand/collapse functionality
  - Multiple field types (text, email, phone, textarea, select, checkbox, radio)
  - Real-time preview showing multi-step form appearance
  - Professional gradient design with numbered steps
- **Complete Leads Management System**: Simplified leads dashboard with:
  - Quick stats widgets (Today, Week, Month, Total)
  - Category filtering and sortable table columns
  - 20 leads per page with smart pagination
  - Professional action buttons and status badges
- **Settings Management Panel**: Dropdown menu system with:
  - Site Settings (frontend configurations)
  - Notification Settings (SMTP and WhatsApp)
  - Payment Settings (Razorpay integration)
- **Admin Panel Complete**: Full-featured admin system ready for frontend development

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