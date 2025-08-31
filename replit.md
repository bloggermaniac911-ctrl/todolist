# Overview

This is a full-stack todo application built with React and Express, featuring a modern UI design using shadcn/ui components and Tailwind CSS. The application provides task management capabilities with features like task filtering, progress tracking, bulk operations, and data persistence. The architecture follows a clean separation between client and server with a shared schema for type safety.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development tooling
- **UI Library**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: Custom hooks with local storage persistence for task data
- **Routing**: Wouter for lightweight client-side routing
- **Data Fetching**: TanStack Query for server state management (prepared for future API integration)
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development Server**: Custom Vite integration for hot module replacement
- **Storage Interface**: Abstracted storage layer with in-memory implementation (ready for database integration)
- **API Structure**: RESTful API endpoints with /api prefix (routes currently stubbed)
- **Error Handling**: Centralized error middleware with structured error responses

## Data Layer
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Management**: Shared TypeScript schemas using Zod for validation
- **Type Safety**: End-to-end type safety from database to frontend using shared types
- **Migrations**: Drizzle Kit for database schema migrations
- **Current Storage**: In-memory storage with interface ready for database persistence

## UI/UX Design System
- **Design Tokens**: CSS custom properties for consistent theming
- **Typography**: Custom font stack with Lora (serif) and Space Grotesk (sans-serif)
- **Color System**: Semantic color tokens with light/dark theme support
- **Component Library**: Comprehensive shadcn/ui component set with consistent styling
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints

## Development Workflow
- **Build System**: Vite for frontend bundling and esbuild for server compilation
- **Type Checking**: TypeScript strict mode with path mapping for clean imports
- **Code Quality**: ESLint and Prettier integration (implied by project structure)
- **Hot Reload**: Vite HMR for frontend and tsx for backend development

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form for form management
- **Build Tools**: Vite with React plugin, TypeScript compiler, esbuild for production builds
- **Routing**: Wouter for lightweight client-side routing

## UI and Styling
- **Component Library**: Comprehensive Radix UI primitive set for accessible components
- **Styling**: Tailwind CSS with PostCSS processing and Autoprefixer
- **Icons**: Lucide React for consistent iconography
- **Utilities**: clsx and tailwind-merge for conditional styling, class-variance-authority for component variants

## Data Management
- **Database**: Drizzle ORM with PostgreSQL dialect, Neon Database serverless driver
- **Validation**: Zod for runtime type validation and schema definition
- **State**: TanStack Query for server state management
- **Storage**: Local storage utilities for client-side persistence

## Development Tools
- **TypeScript**: Full TypeScript support with strict configuration
- **Session Management**: Connect PG Simple for PostgreSQL session storage (prepared)
- **Development**: tsx for TypeScript execution, Replit-specific development plugins
- **Date Handling**: date-fns for date manipulation and formatting

## Utility Libraries
- **ID Generation**: nanoid for unique identifier generation
- **CSS Processing**: PostCSS with Tailwind CSS and Autoprefixer
- **Carousel**: Embla Carousel React for interactive components
- **Command Interface**: cmdk for command palette functionality