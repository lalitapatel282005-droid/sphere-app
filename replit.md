# Sphere Social Media Application

## Overview

Sphere is a modern social media platform built as a full-stack web application. The project implements a mobile-first Instagram-like interface with real-time messaging capabilities. Users can create posts with text and images, interact through likes and comments, follow other users, and engage in private messaging. The application features a clean, modern UI using shadcn/ui components with a gradient-based design system and smooth animations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built with React and TypeScript, utilizing a component-based architecture. The UI is constructed with shadcn/ui components providing a consistent design system with Radix UI primitives. State management is handled through React Query for server state and React Context for authentication state. The application uses wouter for client-side routing, providing a lightweight navigation solution. Custom CSS with Tailwind provides responsive styling with a mobile-first approach, featuring gradient designs and smooth animations.

### Backend Architecture
The server follows an Express.js REST API pattern with TypeScript. Routes are organized in a modular structure with authentication middleware using JWT tokens. The storage layer implements a repository pattern with an abstract interface, allowing for flexible database implementations. Real-time functionality is provided through WebSocket connections for instant messaging features.

### Database Design
The application uses PostgreSQL with Drizzle ORM for type-safe database operations. The schema includes core entities for users, posts, comments, likes, follows, messages, and conversations. UUID primary keys are used throughout for better scalability. The database supports social media features like user relationships, content interactions, and messaging systems.

### Authentication & Authorization
JWT-based authentication is implemented with bcrypt for password hashing. The system uses Bearer token authentication for API requests and includes middleware for protecting routes. User sessions are managed client-side with localStorage for token persistence.

### Real-time Communication
WebSocket integration enables real-time messaging between users. The system maintains client connections and handles message routing efficiently. Chat functionality includes message history, read receipts, and conversation management.

### Mobile-First Design
The UI is optimized for mobile devices with a maximum width container, bottom navigation, and touch-friendly interactions. The design includes Instagram-style features like stories, post cards, and messaging interfaces.

## External Dependencies

### Database & ORM
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect
- **@neondatabase/serverless**: Database connection pooling

### UI & Styling
- **shadcn/ui**: Component library built on Radix UI primitives
- **Radix UI**: Low-level UI primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography

### State Management & Data Fetching
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form state management with validation
- **@hookform/resolvers**: Form validation resolvers

### Authentication & Security
- **bcrypt**: Password hashing for user security
- **jsonwebtoken**: JWT token generation and verification

### Development & Build Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety across the application
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Plugins**: Development environment integration

### Real-time Communication
- **WebSocket (ws)**: Real-time bidirectional communication
- **Native WebSocket API**: Client-side WebSocket implementation

### Routing & Navigation
- **wouter**: Lightweight client-side routing library