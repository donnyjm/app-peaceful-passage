# Peaceful Passage - AI-Powered End-of-Life Administration Platform

## Overview

Peaceful Passage is a compassionate AI-powered platform designed to automate administrative tasks for families dealing with end-of-life situations. The application combines modern web technologies with AI capabilities to process documents, generate task lists, and provide guidance during difficult times.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Build Tool**: Vite for development and production builds
- **UI Framework**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Database**: PostgreSQL with Drizzle ORM
- **Database Connection**: Neon Database serverless PostgreSQL
- **File Handling**: Multer for document uploads with 10MB size limit
- **Development**: TSX for TypeScript execution in development

### Design Philosophy
The application follows a grief-centered design approach with:
- Calming color palette (soft blues, gentle grays)
- Minimal interface to reduce cognitive load
- Large, readable typography
- Accessible design considerations
- Compassionate UI patterns

## Key Components

### Database Schema
- **Users**: Authentication and user profile management
- **Tasks**: Categorized task system with priority levels and status tracking
- **Documents**: File upload and processing with metadata storage
- **Activities**: User action tracking and timeline
- **AI Guidance**: Personalized AI-generated recommendations

### Task Management System
- **Categories**: high_priority, financial, government, utilities, subscriptions, personal
- **Priorities**: urgent, high, medium, low
- **Statuses**: pending, in_progress, completed
- **Progress Tracking**: Real-time completion percentage calculation

### Document Processing
- **Supported Formats**: PDF, JPG, PNG, DOC, DOCX
- **AI Integration**: OpenAI GPT-4 for document analysis and task generation
- **Secure Storage**: File upload handling with validation and security measures

### AI Services
- **Document Analysis**: Extract key information from death certificates and legal documents
- **Task Generation**: Create personalized task lists based on user circumstances
- **Progress Analysis**: Provide guidance based on completion status
- **Recommendations**: Generate next steps and priority suggestions

## Data Flow

1. **User Authentication**: Simple username/password authentication
2. **Document Upload**: Users upload death certificates and related documents
3. **AI Processing**: Documents are analyzed using OpenAI GPT-4
4. **Task Generation**: AI creates personalized task lists based on document analysis
5. **Progress Tracking**: Real-time updates on task completion and overall progress
6. **Guidance Generation**: AI provides contextual recommendations and next steps

## External Dependencies

### Production Dependencies
- **Database**: @neondatabase/serverless for PostgreSQL connection
- **ORM**: drizzle-orm with drizzle-zod for type-safe database operations
- **AI**: OpenAI API for document processing and guidance generation
- **UI Components**: Extensive Radix UI component library
- **File Upload**: Multer for handling document uploads
- **Date Handling**: date-fns for date formatting and manipulation

### Development Dependencies
- **Build Tools**: Vite with React plugin and TypeScript support
- **Development Server**: TSX for TypeScript execution
- **Database Tools**: Drizzle Kit for schema management and migrations
- **Replit Integration**: Cartographer and runtime error overlay for development

## Deployment Strategy

### Development Environment
- **Server**: Node.js with Express serving both API and static files
- **Database**: PostgreSQL connection via environment variable
- **File Storage**: Local filesystem with uploads directory
- **Hot Reload**: Vite HMR for frontend, TSX for backend

### Production Build
- **Frontend**: Vite build generates optimized static assets
- **Backend**: ESBuild bundles server code for production
- **Database**: Drizzle migrations for schema deployment
- **Environment**: NODE_ENV-based configuration switching

### File Structure
- **client/**: React frontend application
- **server/**: Express backend with API routes
- **shared/**: Common TypeScript schemas and types
- **migrations/**: Database migration files
- **uploads/**: Document storage directory

## Changelog

```
Changelog:
- July 03, 2025. Initial setup
- July 03, 2025. Added PostgreSQL database integration
  - Replaced in-memory storage with database storage
  - Added database relations for all entities
  - Created database initialization with seed data
  - Updated server to use DatabaseStorage instead of MemStorage
- July 03, 2025. Implemented AI-driven intelligent automation
  - Integrated OpenAI GPT-4 for document analysis and task generation
  - Added automatic document processing with task creation
  - Created AI Assistant component for proactive user guidance
  - Implemented smart recommendations and progress analysis
  - Added automatic task generation based on user profile
  - Enhanced platform to be fully AI-driven and anticipatory
- July 03, 2025. Added comprehensive family support system
  - Emergency Support: 24/7 crisis hotlines and grief counseling access
  - Family Coordination: Multi-user collaboration and task delegation
  - Financial Overview: Estate management and account tracking
  - Immediate Care: Pet care, home security, medical equipment, childcare
  - Integrated emotional support with practical administrative tools
  - Redesigned dashboard to prioritize both tasks and wellbeing
- July 03, 2025. Added funeral day and aftermath comprehensive support
  - Funeral Logistics: Day-of coordination, venue setup, food arrangements
  - Meal Coordination: Reception catering, family meals, community meal trains
  - Aftermath Support: Grief counseling, children's support, visitor management
  - Addresses critical immediate needs: food, rest, transportation, spiritual care
  - Covers the complete journey from funeral day through months of healing
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```