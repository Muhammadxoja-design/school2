# School Management System

## Overview

This is a comprehensive school management system built with modern web technologies. The application provides functionality for managing students, tracking attendance, viewing analytics, and maintaining school information. It features a clean, responsive interface with real-time data updates and interactive dashboards.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: Shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful APIs with proper HTTP status codes and error handling
- **Data Validation**: Zod schemas shared between frontend and backend
- **Storage Layer**: Abstracted storage interface supporting both in-memory and database implementations

### Database Design
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL configured for production use
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment

### Key Data Models
- **Students**: Complete student records with personal information, documents, and class assignments
- **Attendance**: Daily attendance tracking with status (present, absent, late, excused)
- **Classes**: Class management with teacher assignments and student counts
- **School Info**: Institution metadata and configuration

### Authentication & Security
- Session-based authentication with PostgreSQL session storage
- Environment variable configuration for database credentials
- Input validation and sanitization at API endpoints

### Development Architecture
- **Monorepo Structure**: Shared schemas and utilities between client and server
- **Hot Reload**: Vite development server with HMR for rapid development
- **Type Safety**: End-to-end TypeScript with shared type definitions
- **Error Handling**: Centralized error handling with user-friendly messages

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL driver for database connectivity
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-zod**: Integration between Drizzle schemas and Zod validation
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI Libraries
- **@radix-ui/react-***: Comprehensive set of accessible UI primitives
- **@tanstack/react-query**: Server state management and data fetching
- **@hookform/resolvers**: Form validation integration
- **tailwindcss**: Utility-first CSS framework

### Development Tools
- **vite**: Modern build tool and development server
- **typescript**: Static type checking
- **@replit/vite-plugin-***: Replit-specific development enhancements

### Utility Libraries
- **clsx & tailwind-merge**: Conditional class name management
- **date-fns**: Date manipulation and formatting
- **zod**: Runtime type validation and schema definition
- **wouter**: Lightweight React router

The system is designed for scalability with a clear separation of concerns, making it easy to extend functionality and maintain code quality as the application grows.