# Overview

This is DemoMaker Pro 2.0, an advanced web application for generating professional demo packs of JavaScript/CSS visual effects. The system uses AI-powered analysis to evaluate effects, predict market performance, and automatically render high-quality video demonstrations. Built with modern web technologies, it provides a comprehensive dashboard for managing effects, rendering pipelines, and market intelligence.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component development
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming, featuring a dark cosmic theme with neon accents
- **UI Components**: Radix UI primitives with custom "Divine" themed components (DivineCard, DivineButton) for consistent design
- **State Management**: TanStack Query (React Query) for server state management with real-time data fetching
- **Routing**: Wouter for lightweight client-side routing
- **Animations**: Framer Motion for smooth transitions and micro-interactions
- **Build Tool**: Vite with custom configuration for development and production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript for end-to-end type safety
- **API Design**: RESTful endpoints organized by feature domains (effects, rendering, metrics, packs)
- **Real-time Updates**: Polling-based approach for live metrics and render progress
- **Modular Services**: 
  - Quantum Analyzer for AI-powered effect analysis
  - Market Intelligence for trend prediction
  - Visual Processor for effect optimization
  - Video Engine for rendering management
  - Pack Assembler for demo pack creation
  - Metrics Monitor for system performance tracking

## Data Storage
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon serverless database for scalable cloud deployment
- **Schema Management**: Drizzle Kit for migrations and schema versioning
- **Tables**: Users, effects, render jobs, pack configurations, system metrics, market insights, and AI engines

## AI and Analysis Engine
- **Local AI Processing**: Custom quantum analyzer and visual processor for effect analysis
- **Market Intelligence**: Predictive algorithms for market trend analysis and revenue estimation
- **Performance Optimization**: Automated suggestions for code improvements and mobile compatibility
- **Real-time Metrics**: System monitoring with alerts and performance tracking

## Rendering Pipeline
- **Video Generation**: Multi-quality rendering (8K, 4K, HD, Mobile) with progress tracking
- **Pack Assembly**: Automated creation of demo packages with documentation and previews
- **Export Formats**: Support for multiple compression formats (ZIP, 7Z, TAR.GZ)
- **Quality Control**: AI-driven quality assessment and optimization suggestions

## Development Workflow
- **Monorepo Structure**: Shared types and schemas between client and server
- **Hot Reload**: Vite development server with fast refresh for rapid development
- **Type Safety**: End-to-end TypeScript with strict configuration
- **Path Aliases**: Organized imports with @ prefixes for clean code structure

# External Dependencies

## Core Framework Dependencies
- **@tanstack/react-query**: Server state management and caching
- **framer-motion**: Animation and gesture library
- **wouter**: Lightweight routing solution
- **drizzle-orm**: Type-safe database ORM
- **@neondatabase/serverless**: Serverless PostgreSQL client

## UI Component Libraries
- **@radix-ui/***: Comprehensive set of accessible UI primitives including dialogs, dropdowns, tooltips, and form components
- **lucide-react**: Icon library for consistent iconography
- **class-variance-authority**: Component variant management
- **clsx**: Conditional className utility

## Development Tools
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production builds
- **tailwindcss**: Utility-first CSS framework
- **postcss**: CSS post-processing with autoprefixer

## Database and Backend
- **express**: Web application framework
- **drizzle-zod**: Schema validation integration
- **connect-pg-simple**: PostgreSQL session store
- **zod**: Schema validation library

## Additional Utilities
- **date-fns**: Date manipulation library
- **embla-carousel-react**: Carousel component
- **react-hook-form**: Form handling with validation
- **vaul**: Drawer component for mobile interfaces