# SocialRouteX - AI-Powered Social Media Growth Roadmap Generator

## Overview

SocialRouteX is an AI-powered web application that generates personalized, comprehensive social media growth roadmaps for creators, entrepreneurs, and businesses. The application collects business details through a multi-step form and uses Google's Gemini AI to produce a detailed 10-section strategy covering brand positioning, content planning, growth tactics, monetization, and actionable daily plans. The output is presented as formatted Markdown with export capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, providing fast HMR and optimized production builds
- **React Router** is notably absent - the application uses a simple view state management system instead, toggling between three views: home, form, and roadmap

**UI Component Strategy**
- **shadcn/ui** component library built on Radix UI primitives, providing accessible, customizable components
- **Tailwind CSS** for utility-first styling with a custom design system defined in the configuration
- Custom CSS variables for theming (light/dark mode support via class-based dark mode)
- Typography system uses Inter for headings/UI and Source Sans Pro for body text (Google Fonts)

**State Management**
- **TanStack Query (React Query)** for server state management and data fetching
- Local React state for view navigation and form data
- No global state management library - state is lifted to the App component level

**Form Handling**
- **React Hook Form** for form state and validation
- **Zod** schemas (via `@hookform/resolvers`) for runtime type validation
- Shared schema definitions between client and server for type safety

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for the REST API
- Single API endpoint: `POST /api/generate-roadmap`
- Custom middleware for request logging and JSON response capture
- Development-only Vite middleware integration for HMR during development

**AI Integration**
- **Google Gemini API** (`@google/genai`) for roadmap generation
- System prompt engineering defines SocialRouteX as a social media strategist persona
- Structured output enforces a 10-section Markdown format covering strategy, tactics, and implementation

**Request/Response Flow**
1. Client submits validated form data via POST request
2. Server validates request body against shared Zod schema
3. Gemini AI receives structured JSON input with business details
4. AI generates comprehensive Markdown-formatted roadmap
5. Server returns roadmap string to client for display

### Data Storage Solutions

**Current Implementation**
- **In-memory storage** via `MemStorage` class implementing `IStorage` interface
- User storage capability exists but is not actively used in the current application flow
- No database persistence - the application is stateless between sessions

**Database Schema (Unused)**
- **Drizzle ORM** configured with PostgreSQL dialect
- **Neon Database** serverless PostgreSQL provider configured via connection string
- Schema defines a `users` table with UUID primary keys, username, and password fields
- Authentication/user system is scaffolded but not implemented in the current application flow

**Rationale**: The application is designed as a stateless roadmap generator. While database infrastructure exists, the core value proposition doesn't require user accounts or data persistence. Future iterations could add user history, saved roadmaps, or premium features requiring authentication.

### External Dependencies

**AI Services**
- **Google Gemini API** - Primary dependency for roadmap generation using the `gemini-2.5-flash` model
- API key required via `GEMINI_API_KEY` environment variable

**Database Infrastructure (Configured but Unused)**
- **Neon Database** - Serverless PostgreSQL provider
- Connection string required via `DATABASE_URL` environment variable
- **Drizzle Kit** for schema migrations

**UI Component Libraries**
- **Radix UI** - Comprehensive collection of unstyled, accessible component primitives (@radix-ui/react-*)
- **React Icons** (react-icons/si) for social media platform icons
- **Lucide React** for general iconography
- **React Markdown** for rendering AI-generated Markdown output

**Styling & Design**
- **Tailwind CSS** with PostCSS for processing
- **class-variance-authority** for component variant management
- **clsx** and **tailwind-merge** for conditional class composition

**Development Tools**
- **Replit-specific plugins** for runtime error overlay, cartographer, and dev banner (development only)
- **tsx** for TypeScript execution in development
- **esbuild** for production server bundling

**Font Resources**
- **Google Fonts**: Inter and Source Sans 3 families loaded via CDN