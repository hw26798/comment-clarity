# Comment Clarity - AI-Powered Comment Analytics

## Overview

Comment Clarity is a web application that provides AI-driven analytics for comments and reviews from multiple platforms (YouTube, Instagram, and blogs). The application uses OpenAI to perform sentiment analysis, extract themes, and generate actionable summaries from user-submitted URLs. Users authenticate via Replit Auth, submit URLs for analysis, and view comprehensive dashboards showing sentiment distribution, key metrics, and individual comment breakdowns.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and bundler.

**UI Component System**: Built on shadcn/ui (Radix UI primitives) with Tailwind CSS for styling. The design follows a data-dense analytics approach inspired by Linear and Stripe Dashboard, emphasizing clarity and efficient data presentation.

**State Management**: 
- TanStack Query (React Query) for server state management, API calls, and caching
- React hooks for local component state
- Custom hooks for reusable logic (e.g., `useAuth`, `useIsMobile`)

**Routing**: Wouter for lightweight client-side routing

**Key Design Decisions**:
- **Component Library Choice**: Radix UI primitives provide accessible, unstyled components that integrate seamlessly with Tailwind CSS, allowing for consistent design system implementation
- **Design System**: Uses Inter font for readability and JetBrains Mono for metrics/data, with a systematic spacing scale (4, 6, 8, 12, 16, 20, 24 units)
- **Layout Pattern**: Sidebar + main content layout with fixed-width sidebar (256px) and responsive main content area

### Backend Architecture

**Framework**: Express.js running on Node.js with TypeScript

**API Design**: RESTful API with the following key endpoints:
- `GET /api/auth/user` - Retrieve current authenticated user
- `GET /api/analyses` - List all analyses for current user
- `GET /api/analyses/:id` - Get specific analysis details
- `GET /api/analyses/:id/comments` - Get comments for an analysis
- `POST /api/analyses` - Create new analysis request

**Authentication Flow**:
- Replit Auth with OpenID Connect (OIDC) using passport.js
- Session-based authentication with PostgreSQL session store
- Middleware (`isAuthenticated`) protects routes requiring authentication

**Key Design Decisions**:
- **Session Management**: Uses PostgreSQL-backed sessions for persistence and scalability, avoiding in-memory storage limitations
- **Middleware Pattern**: Request logging middleware captures API performance metrics and response data for debugging
- **Storage Abstraction**: `IStorage` interface allows for future storage backend changes while maintaining consistent user operations

### Data Storage

**Database**: PostgreSQL (via Neon serverless with WebSocket connections)

**ORM**: Drizzle ORM for type-safe database queries and schema management

**Schema Design**:
- **users**: Stores user profile data (id, email, name, profile image)
- **sessions**: PostgreSQL-backed session storage for authentication
- **analyses**: Tracks analysis requests with status, URL, platform, sentiment counts, summary, and themes
- **comments**: Individual comments linked to analyses with sentiment, text, author, and engagement metrics

**Key Design Decisions**:
- **Cascade Deletes**: Comments automatically delete when their parent analysis is removed
- **Status Tracking**: Analysis status field ('pending', 'processing', 'completed', 'failed') enables async processing workflow
- **Aggregated Metrics**: Sentiment counts stored at analysis level for fast dashboard rendering without querying all comments

### External Dependencies

**AI/ML Services**:
- **OpenAI API**: Used for sentiment analysis, theme extraction, and summary generation of comments
- Integration point: `server/routes.ts` handles OpenAI API calls during analysis processing

**Authentication**:
- **Replit Auth (OIDC)**: Primary authentication provider
- Discovery endpoint: `https://replit.com/oidc` or custom `ISSUER_URL`
- Session management via `connect-pg-simple`

**Database**:
- **Neon Serverless PostgreSQL**: Primary database with WebSocket support for serverless environments
- Connection pooling managed by `@neondatabase/serverless`

**Third-Party UI Libraries**:
- **Recharts**: Data visualization for sentiment distribution pie charts
- **Radix UI**: Accessible component primitives (30+ components including dialogs, dropdowns, tooltips)
- **Lucide React**: Icon library for consistent iconography
- **React Icons**: Additional platform-specific icons (Instagram, etc.)

**Build & Development Tools**:
- **Vite**: Development server and production bundler
- **ESBuild**: Server-side TypeScript bundling for production
- **TypeScript**: Type safety across entire codebase
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing with Autoprefixer

**Environment Variables Required**:
- `DATABASE_URL`: PostgreSQL connection string
- `OPENAI_API_KEY`: OpenAI API authentication
- `SESSION_SECRET`: Session encryption key
- `ISSUER_URL`: OIDC issuer URL (optional, defaults to Replit)
- `REPL_ID`: Replit environment identifier for OIDC client ID