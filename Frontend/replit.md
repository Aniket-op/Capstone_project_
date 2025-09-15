# Overview

This is a full-stack web application for monitoring solar panel performance in real-time. The application provides an analytics dashboard for tracking key solar metrics including temperature, humidity, current, solar irradiance, and power generation data. Users can create accounts, authenticate securely, and visualize their solar panel data through interactive charts and graphs.

# User Preferences

Preferred communication style: Simple, everyday language.

# Recent Changes

**August 21, 2025**: Successfully built and deployed complete smart solar panel monitoring application with:
- Full-stack authentication system using JWT tokens
- Real-time analytics dashboard with interactive charts (Recharts)
- Comprehensive solar data visualization (temperature, humidity, current, irradiance, power generation)
- Responsive design with status cards and navigation
- Mock data generation system for demonstration
- User confirmed application is working perfectly

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern React features
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Framework**: Tailwind CSS with shadcn/ui component library for consistent, accessible components
- **Client-Side Routing**: wouter for lightweight routing without the complexity of React Router
- **State Management**: React Query (@tanstack/react-query) for server state management, caching, and synchronization
- **Charts and Visualization**: Recharts for rendering interactive solar data charts
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

## Backend Architecture
- **Runtime**: Node.js with Express.js for RESTful API endpoints
- **Language**: TypeScript for full-stack type safety
- **Authentication**: JWT (JSON Web Tokens) for stateless authentication
- **Password Security**: bcryptjs for secure password hashing
- **Data Validation**: Zod schemas shared between client and server
- **Storage Layer**: Abstracted storage interface supporting both in-memory (development) and database implementations

## Database Design
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless database integration
- **Schema Management**: Drizzle migrations for version-controlled schema changes
- **Tables**:
  - `users`: User account information (id, username, email, hashed password)
  - `solar_data`: Time-series solar panel metrics with foreign key to users

## Authentication & Authorization
- **Strategy**: JWT-based authentication with Bearer tokens
- **Security**: Passwords hashed with bcrypt, secure token verification middleware
- **Protected Routes**: Route-level authentication checks on both client and server
- **Session Management**: Token stored in localStorage with automatic cleanup on logout

## API Structure
- **Authentication Endpoints**: 
  - `POST /api/auth/login` - User login
  - `POST /api/auth/signup` - User registration  
  - `GET /api/auth/me` - Get current user profile
- **Solar Data Endpoints**:
  - `GET /api/solar/data` - Fetch user's solar data history
  - `GET /api/solar/latest` - Get most recent solar readings
  - `POST /api/solar/data` - Create new solar data entries

## Development Architecture
- **Monorepo Structure**: Shared TypeScript types and schemas between client/server
- **Hot Reload**: Vite development server with HMR for rapid development
- **Error Handling**: Centralized error handling with user-friendly error messages
- **Code Organization**: Feature-based folder structure with clear separation of concerns

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle Kit**: Database migration and schema management tools

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Radix UI**: Headless UI primitives for accessible components
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind
- **Lucide React**: Icon library for consistent iconography
- **Recharts**: Charting library for data visualization

## Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Static type checking across the entire stack
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration

## Authentication & Security
- **bcryptjs**: Password hashing library
- **jsonwebtoken**: JWT token generation and verification
- **Zod**: Runtime type validation and schema definition

## State Management & API
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form state management and validation
- **Wouter**: Lightweight client-side routing

## Replit Integration
- **Replit Vite Plugins**: Development environment integration and error overlay
- **Environment Variables**: Secure configuration management for database connections and JWT secrets