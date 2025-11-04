# Comment Clarity - Technical Documentation

## Table of Contents
1. [Technologies Used](#technologies-used)
2. [Project File Structure](#project-file-structure)
3. [File Descriptions](#file-descriptions)

---

## Technologies Used

### Frontend Technologies

#### Core Framework & Build Tools
- **React 18.3** - Modern UI library with hooks and concurrent features
- **TypeScript 5.x** - Type-safe JavaScript with static type checking
- **Vite 5.x** - Next-generation frontend build tool with HMR (Hot Module Replacement)
- **Wouter 3.x** - Lightweight client-side routing (~1.5KB)

#### UI Component Libraries
- **Shadcn UI** - Accessible, customizable component collection built on Radix UI
- **Radix UI** - Unstyled, accessible component primitives (30+ components)
  - Dialog, Dropdown Menu, Popover, Tooltip, Select, Tabs, etc.
- **Tailwind CSS 4.x** - Utility-first CSS framework
- **Tailwind CSS Animate** - Animation utilities for Tailwind
- **Class Variance Authority (CVA)** - Component variant management
- **Tailwind Merge** - Intelligent Tailwind class merging utility

#### Data Visualization
- **Recharts 2.x** - Composable charting library built on D3
  - Pie charts for sentiment distribution
  - Responsive and customizable charts

#### State Management & Data Fetching
- **TanStack Query (React Query) v5** - Powerful async state management
  - Server state synchronization
  - Automatic background refetching
  - Request deduplication and caching
- **React Hook Form 7.x** - Performant form state management
- **@hookform/resolvers** - Form validation resolvers for various libraries

#### Form Validation
- **Zod 3.x** - TypeScript-first schema validation
- **Drizzle-Zod** - Zod schema generation from Drizzle ORM models
- **Zod Validation Error** - Better Zod error formatting

#### Icons & Visual Assets
- **Lucide React** - Modern icon library with 1000+ icons
- **React Icons** - Platform-specific icons (Instagram, YouTube, etc.)

#### Styling Utilities
- **clsx** - Utility for constructing className strings
- **date-fns** - Modern date utility library
- **Framer Motion 11.x** - Production-ready motion library for React
- **Next Themes** - Dark mode and theme management

#### Developer Tools (Frontend)
- **@vitejs/plugin-react** - Official Vite plugin for React with Fast Refresh
- **@replit/vite-plugin-cartographer** - Replit-specific build optimizations
- **@replit/vite-plugin-dev-banner** - Development environment banner
- **@replit/vite-plugin-runtime-error-modal** - Enhanced error overlay
- **PostCSS 8.x** - CSS transformations and processing
- **Autoprefixer** - Automatic vendor prefix addition

---

### Backend Technologies

#### Core Runtime & Framework
- **Node.js** - JavaScript runtime environment
- **Express.js 4.x** - Minimalist web framework for Node.js
- **TypeScript 5.x** - Type-safe backend development
- **TSX** - TypeScript execution and REPL for development

#### Database & ORM
- **PostgreSQL** - Powerful open-source relational database
- **Neon Serverless (@neondatabase/serverless)** - Serverless Postgres with WebSocket support
- **Drizzle ORM 0.36+** - TypeScript ORM with excellent type inference
- **Drizzle-Kit** - Database migration and introspection toolkit

#### Authentication
- **Passport.js 0.7.x** - Authentication middleware for Node.js
- **Passport-Local** - Local username/password authentication strategy
- **OpenID Client 5.x** - OpenID Connect (OIDC) implementation
- **Express Session 1.x** - Session middleware for Express
- **Connect PG Simple** - PostgreSQL session store for express-session

#### AI/ML Integration
- **OpenAI SDK 4.x** - Official OpenAI API client
  - GPT-4o-mini model for sentiment analysis
  - JSON mode for structured outputs
  - Function calling capabilities

#### Utilities & Performance
- **Memoizee** - Complete memoization solution for JavaScript
- **Memorystore** - In-memory session storage fallback
- **ws (WebSocket)** - WebSocket client and server implementation

#### Developer Tools (Backend)
- **ESBuild** - Extremely fast JavaScript bundler
- **@types/*** - TypeScript type definitions for JavaScript libraries
  - @types/express, @types/node, @types/passport, etc.

---

### Shared Technologies

#### Schema & Validation
- **Drizzle ORM** - Shared schema definitions between frontend and backend
- **Zod** - Unified validation across the stack

---

### Development & Build Tools

#### Package Management
- **npm** - Node package manager

#### Configuration Files
- **TypeScript Config** - Strict type checking configuration
- **Tailwind Config** - Custom design system tokens
- **Vite Config** - Development server and build configuration
- **PostCSS Config** - CSS processing pipeline
- **Drizzle Config** - Database connection and migration settings

---

## Project File Structure

```
comment-clarity/
│
├── client/                           # Frontend React application
│   ├── public/
│   │   └── favicon.png              # Application favicon
│   │
│   ├── src/
│   │   ├── components/              # React components
│   │   │   ├── ui/                  # Shadcn UI component primitives (50+ files)
│   │   │   │   ├── accordion.tsx
│   │   │   │   ├── alert-dialog.tsx
│   │   │   │   ├── alert.tsx
│   │   │   │   ├── aspect-ratio.tsx
│   │   │   │   ├── avatar.tsx
│   │   │   │   ├── badge.tsx
│   │   │   │   ├── breadcrumb.tsx
│   │   │   │   ├── button.tsx
│   │   │   │   ├── calendar.tsx
│   │   │   │   ├── card.tsx
│   │   │   │   ├── carousel.tsx
│   │   │   │   ├── chart.tsx
│   │   │   │   ├── checkbox.tsx
│   │   │   │   ├── collapsible.tsx
│   │   │   │   ├── command.tsx
│   │   │   │   ├── context-menu.tsx
│   │   │   │   ├── dialog.tsx
│   │   │   │   ├── drawer.tsx
│   │   │   │   ├── dropdown-menu.tsx
│   │   │   │   ├── form.tsx
│   │   │   │   ├── hover-card.tsx
│   │   │   │   ├── input-otp.tsx
│   │   │   │   ├── input.tsx
│   │   │   │   ├── label.tsx
│   │   │   │   ├── menubar.tsx
│   │   │   │   ├── navigation-menu.tsx
│   │   │   │   ├── pagination.tsx
│   │   │   │   ├── popover.tsx
│   │   │   │   ├── progress.tsx
│   │   │   │   ├── radio-group.tsx
│   │   │   │   ├── resizable.tsx
│   │   │   │   ├── scroll-area.tsx
│   │   │   │   ├── select.tsx
│   │   │   │   ├── separator.tsx
│   │   │   │   ├── sheet.tsx
│   │   │   │   ├── sidebar.tsx
│   │   │   │   ├── skeleton.tsx
│   │   │   │   ├── slider.tsx
│   │   │   │   ├── switch.tsx
│   │   │   │   ├── table.tsx
│   │   │   │   ├── tabs.tsx
│   │   │   │   ├── textarea.tsx
│   │   │   │   ├── toast.tsx
│   │   │   │   ├── toaster.tsx
│   │   │   │   ├── toggle-group.tsx
│   │   │   │   ├── toggle.tsx
│   │   │   │   └── tooltip.tsx
│   │   │   │
│   │   │   ├── AnalysisTable.tsx    # Table displaying list of analyses
│   │   │   ├── AnalyzeUrlForm.tsx   # URL input form with platform detection
│   │   │   ├── AppSidebar.tsx       # Application sidebar navigation
│   │   │   ├── MetricCard.tsx       # Reusable metric display card
│   │   │   └── SentimentChart.tsx   # Pie chart for sentiment distribution
│   │   │
│   │   ├── hooks/                   # Custom React hooks
│   │   │   ├── use-mobile.tsx       # Mobile device detection hook
│   │   │   ├── use-toast.ts         # Toast notification management
│   │   │   └── useAuth.ts           # Authentication state hook
│   │   │
│   │   ├── lib/                     # Utility libraries and helpers
│   │   │   ├── authUtils.ts         # Authentication utility functions
│   │   │   ├── queryClient.ts       # React Query client configuration
│   │   │   └── utils.ts             # General utility functions (cn, etc.)
│   │   │
│   │   ├── pages/                   # Page components (routes)
│   │   │   ├── Analyses.tsx         # Analyses list page
│   │   │   ├── AnalysisDetail.tsx   # Individual analysis detail page
│   │   │   ├── Dashboard.tsx        # Main dashboard page (authenticated)
│   │   │   ├── Landing.tsx          # Landing page (public)
│   │   │   └── not-found.tsx        # 404 error page
│   │   │
│   │   ├── App.tsx                  # Root application component with routing
│   │   ├── index.css                # Global styles and Tailwind directives
│   │   └── main.tsx                 # Application entry point
│   │
│   └── index.html                   # HTML template
│
├── server/                          # Backend Express application
│   ├── db.ts                        # Database connection configuration
│   ├── index.ts                     # Server entry point
│   ├── replitAuth.ts                # Replit Auth (OIDC) configuration
│   ├── routes.ts                    # API route handlers
│   ├── storage.ts                   # Data storage interface and implementation
│   └── vite.ts                      # Vite middleware integration
│
├── shared/                          # Shared code between frontend and backend
│   └── schema.ts                    # Database schema and TypeScript types
│
├── attached_assets/                 # User-provided assets
│   └── Comment_Clarity_PDR_EngineeringStyle_1762257404510.docx
│
├── components.json                  # Shadcn UI configuration
├── design_guidelines.md             # UI/UX design system documentation
├── drizzle.config.ts               # Drizzle ORM configuration
├── package.json                     # Node.js dependencies and scripts
├── package-lock.json               # Locked dependency versions
├── postcss.config.js               # PostCSS configuration
├── replit.md                       # Project documentation and architecture
├── tailwind.config.ts              # Tailwind CSS configuration
├── tsconfig.json                   # TypeScript compiler configuration
└── vite.config.ts                  # Vite bundler configuration
```

---

## File Descriptions

### Root Configuration Files

#### `package.json`
**Purpose**: Node.js project manifest defining dependencies, scripts, and metadata.

**Key Scripts**:
- `dev` - Start development server (Express + Vite)
- `build` - Build production bundle
- `db:push` - Sync database schema with Drizzle
- `db:studio` - Open Drizzle Studio (database GUI)

**Key Dependencies**: React, Express, Drizzle ORM, OpenAI, TanStack Query

---

#### `package-lock.json`
**Purpose**: Automatically generated file locking exact dependency versions for reproducible installs.

---

#### `tsconfig.json`
**Purpose**: TypeScript compiler configuration.

**Key Settings**:
- Strict type checking enabled
- Path aliases (`@/`, `@shared/`, `@assets/`)
- ES2020 target with ESNext modules
- React JSX transformation

---

#### `vite.config.ts`
**Purpose**: Vite bundler and development server configuration.

**Features**:
- React plugin with Fast Refresh
- Path aliases resolution
- Replit-specific plugins (cartographer, dev banner, error modal)
- Asset handling for images and fonts

---

#### `tailwind.config.ts`
**Purpose**: Tailwind CSS framework configuration.

**Customizations**:
- Design system color tokens (primary, accent, destructive, etc.)
- Typography scale (Inter, JetBrains Mono fonts)
- Spacing system (consistent 4px-based scale)
- Dark mode support via class strategy
- Custom border radius values
- Animation utilities

---

#### `postcss.config.js`
**Purpose**: PostCSS configuration for CSS processing.

**Plugins**:
- `@tailwindcss/vite` - Tailwind CSS integration
- `autoprefixer` - Automatic vendor prefix addition

---

#### `drizzle.config.ts`
**Purpose**: Drizzle ORM configuration for database migrations.

**Settings**:
- Database driver: PostgreSQL via Neon
- Schema location: `shared/schema.ts`
- Migration output directory
- Connection string from `DATABASE_URL`

---

#### `components.json`
**Purpose**: Shadcn UI CLI configuration.

**Settings**:
- Component installation path: `client/src/components/ui`
- Utility path: `client/src/lib/utils`
- Tailwind config location
- CSS variables theme system
- TypeScript enabled

---

#### `design_guidelines.md`
**Purpose**: Comprehensive UI/UX design system documentation.

**Contents**:
- Color palette (primary, accent, background, foreground)
- Typography scale (Inter for UI, JetBrains Mono for data)
- Spacing system (4, 6, 8, 12, 16, 20, 24 units)
- Component design patterns
- Interaction guidelines (hover, active states)
- Layout patterns (sidebar, cards, tables)

---

#### `replit.md`
**Purpose**: Project overview and architectural documentation.

**Contents**:
- Project status and recent changes
- Technology stack overview
- Database schema documentation
- API endpoint specifications
- Frontend page descriptions
- Development workflow instructions
- Security considerations
- Future enhancement roadmap

---

### Frontend Files

#### `client/index.html`
**Purpose**: HTML template and entry point for the React application.

**Features**:
- Meta tags for SEO and responsive design
- Favicon reference
- Root div mounting point (`#root`)
- Script tag loading `main.tsx`

---

#### `client/src/main.tsx`
**Purpose**: Application entry point that bootstraps React.

**Responsibilities**:
- Render root `<App />` component
- Mount to DOM element `#root`
- Import global styles

---

#### `client/src/App.tsx`
**Purpose**: Root application component with routing and layout structure.

**Features**:
- QueryClientProvider wrapper for React Query
- TooltipProvider for global tooltip support
- Authentication-based conditional routing
- SidebarProvider for authenticated layout
- Route definitions for all pages

**Routes**:
- `/` - Landing (public) or Dashboard (authenticated)
- `/analyses` - Analyses list page
- `/analysis/:id` - Analysis detail page
- `*` - 404 Not Found

---

#### `client/src/index.css`
**Purpose**: Global styles, Tailwind directives, and CSS custom properties.

**Contents**:
- Tailwind base, components, and utilities imports
- CSS custom properties for theme colors (light/dark mode)
- Typography settings (Inter, JetBrains Mono)
- Custom utility classes (`hover-elevate`, `active-elevate-2`)
- Base element styles (body, headings)

---

### Frontend Components

#### `client/src/components/AnalysisTable.tsx`
**Purpose**: Table component displaying list of user's analyses.

**Features**:
- Platform icon display (YouTube, Instagram, Blog)
- Status badges (Processing, Completed, Failed)
- Formatted dates (Created, Completed)
- View and Delete action buttons
- Responsive table layout
- Empty state when no analyses exist

**Props**:
- `analyses` - Array of analysis objects

---

#### `client/src/components/AnalyzeUrlForm.tsx`
**Purpose**: Form component for submitting URLs for analysis.

**Features**:
- URL input with validation
- Automatic platform detection (YouTube, Instagram, Blog)
- Platform icon display
- Form submission with React Query mutation
- Loading state during submission
- Error handling with toast notifications
- Cache invalidation after successful submission

**Validation**:
- Required URL field
- Valid URL format via Zod schema

---

#### `client/src/components/AppSidebar.tsx`
**Purpose**: Application sidebar navigation component.

**Features**:
- Comment Clarity branding header
- Navigation menu (Dashboard, Analyses)
- Active route highlighting
- User profile section in footer
- Avatar with name and email
- Logout button
- Responsive collapse/expand behavior

**Navigation Items**:
- Dashboard (LayoutDashboard icon)
- Analyses (FileText icon)

---

#### `client/src/components/MetricCard.tsx`
**Purpose**: Reusable card component for displaying metrics.

**Features**:
- Icon display with customizable color
- Metric title and value
- Optional description text
- Consistent padding and styling
- Hover elevation effect

**Props**:
- `icon` - React component for icon
- `title` - Metric name
- `value` - Metric value (string or number)
- `description` - Optional subtitle
- `iconColor` - Optional icon color class

---

#### `client/src/components/SentimentChart.tsx`
**Purpose**: Pie chart component visualizing sentiment distribution.

**Features**:
- Recharts-based pie chart
- Three sentiment categories (Positive, Neutral, Negative)
- Color-coded segments (green, yellow, red)
- Percentage labels on each segment
- Responsive sizing
- Tooltip on hover
- Legend display

**Props**:
- `positive` - Count of positive comments
- `neutral` - Count of neutral comments
- `negative` - Count of negative comments

---

### Frontend UI Components (Shadcn)

**Location**: `client/src/components/ui/`

These are pre-built, accessible UI primitives from Shadcn/Radix UI:

#### Core Interactive Components
- **button.tsx** - Button with multiple variants (default, destructive, outline, ghost, etc.)
- **input.tsx** - Text input field with consistent styling
- **textarea.tsx** - Multi-line text input
- **select.tsx** - Dropdown select component
- **checkbox.tsx** - Checkbox input
- **radio-group.tsx** - Radio button group
- **switch.tsx** - Toggle switch
- **slider.tsx** - Range slider
- **input-otp.tsx** - One-time password input

#### Layout Components
- **card.tsx** - Container card with header, content, and footer sections
- **separator.tsx** - Horizontal or vertical divider
- **tabs.tsx** - Tabbed interface
- **accordion.tsx** - Collapsible content sections
- **collapsible.tsx** - Show/hide content toggle
- **resizable.tsx** - Resizable panel layout
- **scroll-area.tsx** - Custom scrollbar area
- **aspect-ratio.tsx** - Maintain aspect ratio container

#### Navigation Components
- **sidebar.tsx** - Sidebar navigation with provider and primitives
- **navigation-menu.tsx** - Multi-level navigation menu
- **menubar.tsx** - Horizontal menu bar
- **breadcrumb.tsx** - Breadcrumb navigation
- **pagination.tsx** - Pagination controls

#### Overlay Components
- **dialog.tsx** - Modal dialog
- **alert-dialog.tsx** - Confirmation dialog
- **sheet.tsx** - Slide-out panel
- **drawer.tsx** - Bottom drawer (mobile-friendly)
- **popover.tsx** - Floating content popover
- **dropdown-menu.tsx** - Dropdown menu
- **context-menu.tsx** - Right-click context menu
- **hover-card.tsx** - Hover-triggered card
- **tooltip.tsx** - Hover tooltip

#### Feedback Components
- **toast.tsx** - Toast notification primitive
- **toaster.tsx** - Toast notification container
- **alert.tsx** - Alert message banner
- **progress.tsx** - Progress bar
- **skeleton.tsx** - Loading skeleton placeholder

#### Form Components
- **form.tsx** - Form wrapper with React Hook Form integration
- **label.tsx** - Form label
- **calendar.tsx** - Date picker calendar

#### Data Display Components
- **table.tsx** - Data table with header, body, and footer
- **badge.tsx** - Status badge or label
- **avatar.tsx** - User avatar with fallback
- **chart.tsx** - Chart container with Recharts integration
- **carousel.tsx** - Image/content carousel

#### Utility Components
- **toggle.tsx** - Toggle button
- **toggle-group.tsx** - Group of toggle buttons
- **command.tsx** - Command palette (Cmd+K style)

---

### Frontend Hooks

#### `client/src/hooks/useAuth.ts`
**Purpose**: Custom hook for authentication state management.

**Returns**:
- `user` - Current user object (id, email, name, profileImage)
- `isLoading` - Loading state boolean
- `isAuthenticated` - Authentication status boolean

**Implementation**:
- Uses React Query to fetch from `/api/auth/user`
- Caches user data with stale time
- No retry on 401 errors (unauthenticated)

---

#### `client/src/hooks/use-toast.ts`
**Purpose**: Toast notification management hook.

**Features**:
- Queue toast notifications
- Auto-dismiss after timeout
- Update or dismiss specific toasts
- TypeScript-safe toast actions

**Returns**:
- `toast` - Function to show toast
- `toasts` - Array of active toasts
- `dismiss` - Function to dismiss toast

---

#### `client/src/hooks/use-mobile.tsx`
**Purpose**: Responsive design hook to detect mobile devices.

**Features**:
- Media query listener for screen width < 768px
- Updates on window resize
- Returns boolean for mobile state

---

### Frontend Library Files

#### `client/src/lib/utils.ts`
**Purpose**: General utility functions.

**Functions**:
- `cn()` - Intelligent class name merger using clsx and tailwind-merge
  - Prevents conflicting Tailwind classes
  - Example: `cn("px-2", "px-4")` → `"px-4"`

---

#### `client/src/lib/queryClient.ts`
**Purpose**: React Query client configuration.

**Features**:
- Default query and mutation options
- Custom fetch wrapper (`apiRequest`)
- Automatic JSON parsing
- Error handling with toast notifications
- Authentication redirect on 401 errors

**Exports**:
- `queryClient` - Configured QueryClient instance
- `apiRequest` - Fetch wrapper for API calls

---

#### `client/src/lib/authUtils.ts`
**Purpose**: Authentication utility functions.

**Functions**:
- `getLoginUrl()` - Returns login endpoint URL
- `getLogoutUrl()` - Returns logout endpoint URL
- `redirectToLogin()` - Redirects to login page

---

### Frontend Pages

#### `client/src/pages/Landing.tsx`
**Purpose**: Public landing page for unauthenticated users.

**Sections**:
1. **Header** - Logo and login button
2. **Hero Section** - Main headline, description, CTA button
3. **Features Section** - 3 feature cards (Multi-Platform, Sentiment Analysis, Insights)
4. **Footer** - Copyright information

**Design**:
- Gradient hero background
- Lucide icons for features
- Responsive grid layout
- Call-to-action button linking to `/api/login`

---

#### `client/src/pages/Dashboard.tsx`
**Purpose**: Main authenticated dashboard showing analytics overview.

**Sections**:
1. **Header** - "Dashboard" title and subtitle
2. **URL Analysis Form** - Quick access to analyze new URLs
3. **Metric Cards** - 4 key metrics (Total Comments, Avg Sentiment, Analyses, Completed)
4. **Charts Section** - Sentiment Distribution pie chart
5. **Sentiment Breakdown** - Detailed sentiment statistics
6. **Recent Analyses Table** - Latest 5 analyses

**Data Loading**:
- Fetches all user analyses via React Query
- Calculates aggregate metrics from analysis data
- Skeleton loading states
- Empty state when no analyses exist

---

#### `client/src/pages/Analyses.tsx`
**Purpose**: List page showing all user's analyses.

**Features**:
- URL analysis form at top
- Full analysis table (not limited to 5)
- Status filtering (implicitly via completed status)
- Delete functionality
- Loading and empty states

**Data**:
- Fetches all analyses for current user
- Sorted by creation date (newest first)

---

#### `client/src/pages/AnalysisDetail.tsx`
**Purpose**: Detailed view of a single analysis with all insights.

**Sections**:
1. **Breadcrumb Navigation** - Dashboard → Analyses → Analysis Details
2. **Analysis Header** - Title, URL, platform icon, dates
3. **Metric Cards** - Total Comments, Positive Count, Negative Count
4. **Sentiment Distribution Chart** - Pie chart visualization
5. **AI Summary** - Generated summary of overall feedback
6. **Key Themes** - Badge list of extracted themes
7. **Comments Table** - All comments with sentiment badges

**Features**:
- URL parameter extraction (`:id`)
- Parallel data fetching (analysis + comments)
- External link to original URL
- Formatted dates
- Sentiment-colored badges (green/yellow/red)

---

#### `client/src/pages/not-found.tsx`
**Purpose**: 404 error page for invalid routes.

**Features**:
- Centered layout
- "404 - Page Not Found" message
- Home button linking to dashboard

---

### Backend Files

#### `server/index.ts`
**Purpose**: Express server entry point and initialization.

**Responsibilities**:
- Create Express app instance
- Configure middleware (JSON parser, URL encoding, logging)
- Set up session management
- Initialize Replit Auth
- Register API routes
- Integrate Vite development server (dev mode)
- Start HTTP server on port 5000

**Middleware Stack**:
1. JSON body parser
2. URL-encoded body parser
3. Request logging middleware
4. Session middleware
5. Passport initialization
6. Passport session
7. API routes
8. Vite middleware (dev) or static file serving (production)

---

#### `server/db.ts`
**Purpose**: Database connection configuration.

**Features**:
- Neon serverless PostgreSQL connection
- WebSocket-based connection pooling
- Drizzle ORM instance initialization
- Environment variable configuration

**Exports**:
- `db` - Drizzle database instance
- `pool` - Neon connection pool

---

#### `server/storage.ts`
**Purpose**: Data storage interface and PostgreSQL implementation.

**Interface**: `IStorage`
- User operations: `getOrCreateUser()`, `getUserById()`, `getUserBySub()`
- Analysis operations: `createAnalysis()`, `getAnalysisById()`, `getUserAnalyses()`, `updateAnalysis()`
- Comment operations: `createComment()`, `getAnalysisComments()`

**Implementation**: `PgStorage`
- All methods use Drizzle ORM
- Type-safe queries with TypeScript
- Prepared statements for security
- Transaction support where needed

---

#### `server/routes.ts`
**Purpose**: API route handlers and business logic.

**Authentication Routes**:
- `GET /api/login` - Initiate OIDC login flow
- `GET /api/callback` - OIDC callback handler
- `GET /api/logout` - Clear session and logout
- `GET /api/auth/user` - Get current user

**Analysis Routes** (all require authentication):
- `GET /api/analyses` - Get all user analyses
- `POST /api/analyses` - Create new analysis (triggers async processing)
- `GET /api/analyses/:id` - Get specific analysis
- `GET /api/analyses/:id/comments` - Get analysis comments

**Helper Functions**:
- `generateMockComments()` - Creates 15 mock comments with pre-determined sentiments
- `analyzeSentimentWithAI()` - OpenAI sentiment analysis with fallback to expected values
- `generateSummaryWithAI()` - OpenAI summary generation with statistical fallback
- `generateFallbackSummary()` - Creates summary from sentiment counts
- `extractKeyThemesWithAI()` - OpenAI theme extraction with default fallback
- `extractTitle()` - Generates analysis title from URL and platform

**Middleware**:
- `isAuthenticated` - Protects routes requiring authentication
- Request logging for debugging

---

#### `server/replitAuth.ts`
**Purpose**: Replit Auth (OIDC) configuration and Passport.js setup.

**Features**:
- OpenID Connect strategy configuration
- Automatic OIDC discovery
- User serialization/deserialization
- Session management integration
- Creates user in database on first login

**Strategy Configuration**:
- Issuer URL from environment or default to Replit
- Client ID and secret from environment
- Callback URL handling
- Profile scope (email, name, profile picture)

**Exports**:
- `setupAuth(app)` - Initializes Passport and strategies
- `isAuthenticated` - Middleware to protect routes

---

#### `server/vite.ts`
**Purpose**: Vite development server integration with Express.

**Features**:
- Creates Vite dev server in middleware mode
- Handles HMR (Hot Module Replacement)
- Transforms HTML with Vite plugins
- Serves static assets in development

**Exports**:
- `setupVite(app)` - Integrates Vite with Express

**Production Mode**:
- Serves pre-built static files from `dist/public`

---

### Shared Files

#### `shared/schema.ts`
**Purpose**: Centralized database schema and TypeScript types.

**Database Tables**:

1. **users**
   - `id` - Serial primary key
   - `sub` - OIDC subject (unique)
   - `email` - User email
   - `name` - User full name
   - `profileImage` - Avatar URL (nullable)

2. **sessions**
   - `sid` - Session ID (primary key)
   - `sess` - Session data (JSON)
   - `expire` - Expiration timestamp

3. **analyses**
   - `id` - UUID primary key
   - `userId` - Foreign key to users
   - `url` - Analyzed URL
   - `platform` - Platform type (youtube, instagram, blog)
   - `title` - Analysis title
   - `status` - Processing status (processing, completed, failed)
   - `totalComments` - Total comment count
   - `positiveCount` - Positive sentiment count
   - `neutralCount` - Neutral sentiment count
   - `negativeCount` - Negative sentiment count
   - `summary` - AI-generated summary (nullable)
   - `keyThemes` - Array of theme strings (nullable)
   - `createdAt` - Timestamp
   - `completedAt` - Timestamp (nullable)

4. **comments**
   - `id` - UUID primary key
   - `analysisId` - Foreign key to analyses (cascade delete)
   - `author` - Comment author name
   - `text` - Comment content
   - `sentiment` - Sentiment classification (positive, neutral, negative)
   - `sentimentScore` - Score 1-5
   - `likes` - Like count
   - `createdAt` - Timestamp

**Zod Schemas**:
- `insertUserSchema` - Validation for user creation
- `insertAnalysisSchema` - Validation for analysis creation
- `insertCommentSchema` - Validation for comment creation

**TypeScript Types**:
- `User`, `InsertUser` - User types
- `Analysis`, `InsertAnalysis` - Analysis types
- `Comment`, `InsertComment` - Comment types

---

### Asset Files

#### `client/public/favicon.png`
**Purpose**: Application favicon displayed in browser tabs.

---

#### `attached_assets/Comment_Clarity_PDR_EngineeringStyle_1762257404510.docx`
**Purpose**: User-provided project requirement document.

---

## Summary

This application is a full-stack TypeScript application using:
- **Frontend**: React + Vite + Tailwind CSS + Shadcn UI
- **Backend**: Express + TypeScript + Drizzle ORM
- **Database**: PostgreSQL (Neon Serverless)
- **Authentication**: Replit Auth (OpenID Connect)
- **AI**: OpenAI GPT-4o-mini for sentiment analysis

The architecture follows modern best practices with:
- Type-safe shared schema between frontend and backend
- Server-side session management
- React Query for efficient data fetching
- Responsive, accessible UI components
- Graceful error handling and fallbacks

---

## Migration Guides

### Migrating from PostgreSQL to Firebase

This section outlines the step-by-step process to migrate the current PostgreSQL database to Firebase Firestore.

#### Prerequisites
- Firebase account (free tier available)
- Firebase project created
- Firebase CLI installed (`npm install -g firebase-tools`)

#### Step 1: Firebase Project Setup

1. **Create Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Add project"
   - Enter project name: "comment-clarity"
   - Enable Google Analytics (optional)

2. **Enable Firestore Database**
   - In Firebase Console, navigate to "Firestore Database"
   - Click "Create database"
   - Choose production mode
   - Select closest region for best performance

3. **Get Firebase Configuration**
   - Go to Project Settings → General
   - Under "Your apps", click web icon (</>)
   - Register app name: "Comment Clarity Web"
   - Copy Firebase configuration object

#### Step 2: Install Firebase Dependencies

```bash
npm install firebase firebase-admin
npm install --save-dev @types/firebase
```

#### Step 3: Create Firebase Configuration Files

**`server/firebase-admin.ts`** - Server-side Firebase Admin SDK
```typescript
import admin from 'firebase-admin';

// Initialize with service account (from Firebase Console)
admin.initializeApp({
  credential: admin.credential.cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  }),
});

export const db = admin.firestore();
export const auth = admin.auth();
```

**`client/src/lib/firebase.ts`** - Client-side Firebase SDK
```typescript
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
```

#### Step 4: Update Environment Variables

Add to `.env` file:
```
# Server-side (Firebase Admin)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# Client-side (exposed to frontend, prefix with VITE_)
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

#### Step 5: Redesign Data Model for Firestore

Firestore uses NoSQL collections instead of SQL tables. Update `shared/schema.ts`:

```typescript
// Firestore Collections Structure
export interface FirestoreUser {
  uid: string; // Firebase Auth UID
  email: string;
  name: string;
  profileImage?: string;
  createdAt: number; // Unix timestamp
}

export interface FirestoreAnalysis {
  id: string; // Auto-generated document ID
  userId: string; // Reference to user UID
  url: string;
  platform: 'youtube' | 'instagram' | 'blog';
  title: string;
  status: 'processing' | 'completed' | 'failed';
  totalComments: number;
  positiveCount: number;
  neutralCount: number;
  negativeCount: number;
  summary?: string;
  keyThemes?: string[];
  createdAt: number;
  completedAt?: number;
}

export interface FirestoreComment {
  id: string;
  analysisId: string; // Reference to analysis document
  author: string;
  text: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  sentimentScore: number;
  likes: number;
  createdAt: number;
}
```

#### Step 6: Migrate Storage Layer

Replace `server/storage.ts` with Firestore implementation:

```typescript
import { db } from './firebase-admin';
import { Timestamp } from 'firebase-admin/firestore';

export class FirestoreStorage implements IStorage {
  // Users
  async getOrCreateUser(userData: any) {
    const userRef = db.collection('users').doc(userData.uid);
    const doc = await userRef.get();
    
    if (!doc.exists) {
      await userRef.set({
        uid: userData.uid,
        email: userData.email,
        name: userData.name,
        profileImage: userData.profileImage,
        createdAt: Timestamp.now().toMillis(),
      });
    }
    
    return doc.exists ? doc.data() : userData;
  }

  async getUserById(uid: string) {
    const doc = await db.collection('users').doc(uid).get();
    return doc.exists ? doc.data() : null;
  }

  // Analyses
  async createAnalysis(data: any) {
    const analysisRef = db.collection('analyses').doc();
    await analysisRef.set({
      ...data,
      id: analysisRef.id,
      createdAt: Timestamp.now().toMillis(),
    });
    return { id: analysisRef.id, ...data };
  }

  async getUserAnalyses(userId: string) {
    const snapshot = await db.collection('analyses')
      .where('userId', '==', userId)
      .orderBy('createdAt', 'desc')
      .get();
    return snapshot.docs.map(doc => doc.data());
  }

  async getAnalysisById(id: string) {
    const doc = await db.collection('analyses').doc(id).get();
    return doc.exists ? doc.data() : null;
  }

  async updateAnalysis(id: string, data: any) {
    await db.collection('analyses').doc(id).update(data);
  }

  // Comments
  async createComment(data: any) {
    const commentRef = db.collection('comments').doc();
    await commentRef.set({
      ...data,
      id: commentRef.id,
      createdAt: Timestamp.now().toMillis(),
    });
  }

  async getAnalysisComments(analysisId: string) {
    const snapshot = await db.collection('comments')
      .where('analysisId', '==', analysisId)
      .orderBy('createdAt', 'desc')
      .get();
    return snapshot.docs.map(doc => doc.data());
  }
}
```

#### Step 7: Migrate Authentication to Firebase Auth

**Update `server/firebaseAuth.ts`:**
```typescript
import { auth } from './firebase-admin';

export async function verifyFirebaseToken(idToken: string) {
  try {
    const decodedToken = await auth.verifyIdToken(idToken);
    return decodedToken;
  } catch (error) {
    console.error('Error verifying Firebase token:', error);
    return null;
  }
}

export const isAuthenticated = async (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = authHeader.split('Bearer ')[1];
  const decoded = await verifyFirebaseToken(token);
  
  if (!decoded) {
    return res.status(401).json({ error: 'Invalid token' });
  }

  req.user = decoded;
  next();
};
```

**Update `client/src/hooks/useAuth.ts`:**
```typescript
import { auth } from '@/lib/firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { useState, useEffect } from 'react';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setIsLoading(false);
    });
    return unsubscribe;
  }, []);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const logout = async () => {
    await auth.signOut();
  };

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
  };
}
```

#### Step 8: Update API Client to Send Auth Tokens

**Update `client/src/lib/queryClient.ts`:**
```typescript
import { auth } from './firebase';

export async function apiRequest(url: string, options: RequestInit = {}) {
  const user = auth.currentUser;
  const token = user ? await user.getIdToken() : null;

  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(url, { ...options, headers });
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }
  
  return response.json();
}
```

#### Step 9: Data Migration Script

Create a one-time migration script to transfer existing PostgreSQL data to Firestore:

**`scripts/migrate-to-firebase.ts`:**
```typescript
import { db as pgDb } from '../server/db';
import { db as firestoreDb } from '../server/firebase-admin';
import { users, analyses, comments } from '../shared/schema';

async function migrateData() {
  console.log('Starting data migration...');

  // Migrate users
  const pgUsers = await pgDb.select().from(users);
  for (const user of pgUsers) {
    await firestoreDb.collection('users').doc(user.sub).set({
      uid: user.sub,
      email: user.email,
      name: user.name,
      profileImage: user.profileImage,
      createdAt: new Date(user.createdAt).getTime(),
    });
  }
  console.log(`Migrated ${pgUsers.length} users`);

  // Migrate analyses
  const pgAnalyses = await pgDb.select().from(analyses);
  for (const analysis of pgAnalyses) {
    await firestoreDb.collection('analyses').doc(analysis.id).set({
      id: analysis.id,
      userId: analysis.userId.toString(),
      url: analysis.url,
      platform: analysis.platform,
      title: analysis.title,
      status: analysis.status,
      totalComments: analysis.totalComments,
      positiveCount: analysis.positiveCount,
      neutralCount: analysis.neutralCount,
      negativeCount: analysis.negativeCount,
      summary: analysis.summary,
      keyThemes: analysis.keyThemes,
      createdAt: new Date(analysis.createdAt).getTime(),
      completedAt: analysis.completedAt ? new Date(analysis.completedAt).getTime() : null,
    });
  }
  console.log(`Migrated ${pgAnalyses.length} analyses`);

  // Migrate comments
  const pgComments = await pgDb.select().from(comments);
  for (const comment of pgComments) {
    await firestoreDb.collection('comments').doc(comment.id).set({
      id: comment.id,
      analysisId: comment.analysisId,
      author: comment.author,
      text: comment.text,
      sentiment: comment.sentiment,
      sentimentScore: comment.sentimentScore,
      likes: comment.likes,
      createdAt: new Date(comment.createdAt).getTime(),
    });
  }
  console.log(`Migrated ${pgComments.length} comments`);

  console.log('Migration complete!');
}

migrateData().catch(console.error);
```

Run migration:
```bash
npx tsx scripts/migrate-to-firebase.ts
```

#### Step 10: Update Firebase Security Rules

In Firebase Console → Firestore → Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can only read/write their own analyses
    match /analyses/{analysisId} {
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth != null && resource.data.userId == request.auth.uid;
    }
    
    // Users can only read comments for analyses they own
    match /comments/{commentId} {
      allow read: if request.auth != null && 
        get(/databases/$(database)/documents/analyses/$(resource.data.analysisId)).data.userId == request.auth.uid;
      allow write: if request.auth != null;
    }
  }
}
```

#### Step 11: Remove PostgreSQL Dependencies

After successful migration and testing:

```bash
npm uninstall drizzle-orm drizzle-kit @neondatabase/serverless
npm uninstall connect-pg-simple express-session passport passport-local openid-client
```

Remove files:
- `server/db.ts`
- `server/replitAuth.ts`
- `drizzle.config.ts`

#### Step 12: Testing & Validation

1. Test authentication flow (login/logout)
2. Test creating new analyses
3. Test viewing analyses and comments
4. Test dashboard metrics calculation
5. Verify Firebase security rules work correctly
6. Monitor Firebase usage in console

---

### Migrating Dashboard to Google Looker Studio

This section outlines how to integrate Google Looker Studio for advanced analytics visualization.

#### Prerequisites
- Google Cloud account
- Looker Studio access (free with Google account)
- Firebase project (if using Firebase migration above)

#### Option A: Direct Firestore Integration

#### Step 1: Enable Firebase Extension for BigQuery

1. **Install Firebase Extension**
   - Go to Firebase Console → Extensions
   - Search for "Stream Collections to BigQuery"
   - Click Install
   - Select Firestore collections: `analyses`, `comments`
   - Choose BigQuery dataset name: `comment_clarity`

2. **Verify BigQuery Export**
   - Go to [BigQuery Console](https://console.cloud.google.com/bigquery)
   - Check for new dataset `comment_clarity`
   - Verify tables: `analyses_raw_changelog`, `comments_raw_changelog`

#### Step 2: Create Looker Studio Report

1. **Connect to BigQuery**
   - Go to [Looker Studio](https://lookerstudio.google.com/)
   - Click "Create" → "Data Source"
   - Select "BigQuery"
   - Choose your project → `comment_clarity` dataset
   - Select `analyses_raw_changelog` table

2. **Create Calculated Fields**

   **Sentiment Percentage:**
   ```sql
   (SUM(positiveCount) / SUM(totalComments)) * 100
   ```

   **Average Comments per Analysis:**
   ```sql
   AVG(totalComments)
   ```

   **Completion Rate:**
   ```sql
   (COUNT(CASE WHEN status = 'completed' THEN 1 END) / COUNT(*)) * 100
   ```

#### Step 3: Build Dashboard Components

**Key Metrics Scorecards:**
1. Total Analyses
2. Total Comments Analyzed
3. Average Sentiment Score
4. Completion Rate

**Time Series Charts:**
1. Analyses Created Over Time (line chart)
2. Sentiment Trends (stacked area chart)
3. Comments Volume by Platform (bar chart)

**Distribution Charts:**
1. Sentiment Distribution (pie chart)
2. Platform Distribution (donut chart)
3. Status Breakdown (bar chart)

**Detailed Tables:**
1. Recent Analyses (with filters)
2. Top Themes (word cloud or table)

#### Step 4: Add Filters and Interactivity

- Date range filter (last 7 days, 30 days, 90 days, all time)
- Platform filter (YouTube, Instagram, Blog)
- Status filter (Processing, Completed, Failed)
- Sentiment filter (Positive, Neutral, Negative)

#### Step 5: Share Dashboard

1. Click "Share" button
2. Add team members with view/edit permissions
3. Generate embeddable link for iframe integration
4. Set up scheduled email reports

#### Option B: REST API Integration

If not using Firebase, create a backend API endpoint for Looker Studio:

#### Step 1: Create Analytics API Endpoint

**`server/routes.ts`:**
```typescript
app.get('/api/analytics/export', isAuthenticated, async (req, res) => {
  const userId = req.user.id;
  
  const analyses = await storage.getUserAnalyses(userId);
  
  // Format data for Looker Studio
  const exportData = analyses.map(analysis => ({
    analysis_id: analysis.id,
    created_date: new Date(analysis.createdAt).toISOString(),
    completed_date: analysis.completedAt ? new Date(analysis.completedAt).toISOString() : null,
    platform: analysis.platform,
    status: analysis.status,
    total_comments: analysis.totalComments,
    positive_count: analysis.positiveCount,
    neutral_count: analysis.neutralCount,
    negative_count: analysis.negativeCount,
    positive_percentage: (analysis.positiveCount / analysis.totalComments) * 100,
    processing_time_minutes: analysis.completedAt 
      ? (new Date(analysis.completedAt).getTime() - new Date(analysis.createdAt).getTime()) / 60000
      : null,
  }));
  
  res.json(exportData);
});
```

#### Step 2: Use Community Connector

1. **Create Google Apps Script Connector**
   - Go to [Apps Script](https://script.google.com/)
   - Create new project: "Comment Clarity Connector"
   - Use Community Connector template

2. **Implement Connector Code**

```javascript
function getConfig(request) {
  return {
    configParams: [
      {
        type: 'TEXTINPUT',
        name: 'apiUrl',
        displayName: 'API URL',
        helpText: 'Your Comment Clarity API endpoint',
        placeholder: 'https://your-app.replit.app/api/analytics/export',
      },
      {
        type: 'TEXTINPUT',
        name: 'authToken',
        displayName: 'Auth Token',
        helpText: 'Your authentication token',
      },
    ],
  };
}

function getSchema(request) {
  return {
    schema: [
      { name: 'analysis_id', dataType: 'STRING' },
      { name: 'created_date', dataType: 'STRING' },
      { name: 'platform', dataType: 'STRING' },
      { name: 'status', dataType: 'STRING' },
      { name: 'total_comments', dataType: 'NUMBER' },
      { name: 'positive_count', dataType: 'NUMBER' },
      { name: 'neutral_count', dataType: 'NUMBER' },
      { name: 'negative_count', dataType: 'NUMBER' },
      { name: 'positive_percentage', dataType: 'NUMBER' },
      { name: 'processing_time_minutes', dataType: 'NUMBER' },
    ],
  };
}

function getData(request) {
  const url = request.configParams.apiUrl;
  const token = request.configParams.authToken;
  
  const response = UrlFetchApp.fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  
  const data = JSON.parse(response.getContentText());
  
  return {
    schema: getSchema(request).schema,
    rows: data.map(row => ({
      values: [
        row.analysis_id,
        row.created_date,
        row.platform,
        row.status,
        row.total_comments,
        row.positive_count,
        row.neutral_count,
        row.negative_count,
        row.positive_percentage,
        row.processing_time_minutes,
      ],
    })),
  };
}
```

3. **Deploy Connector**
   - Click "Deploy" → "New deployment"
   - Type: "Looker Studio connector"
   - Access: "Anyone with link"

4. **Use in Looker Studio**
   - Create → Data Source
   - Search for your connector
   - Enter API URL and auth token

#### Step 3: Embed Looker Studio in App

Add iframe to Dashboard page:

```typescript
<Card className="col-span-2">
  <CardHeader>
    <CardTitle>Advanced Analytics</CardTitle>
  </CardHeader>
  <CardContent>
    <iframe
      src="https://lookerstudio.google.com/embed/reporting/YOUR_REPORT_ID"
      width="100%"
      height="600"
      frameBorder="0"
      allowFullScreen
    />
  </CardContent>
</Card>
```

---

## Recommended Upgrades

### 1. Real-Time Comment Scraping

**Current State**: Mock data generation
**Upgrade**: Integrate with actual platform APIs

**Implementation**:
- **YouTube**: YouTube Data API v3
  - Install: `npm install googleapis`
  - Get API key from Google Cloud Console
  - Fetch video comments using `commentThreads.list`
  
- **Instagram**: Instagram Graph API
  - Requires Facebook Developer account
  - Instagram Business Account needed
  - Fetch media comments using Graph API
  
- **Blogs**: Web scraping with Cheerio
  - Install: `npm install cheerio axios`
  - Parse HTML to extract comments
  - Handle different comment systems (Disqus, WordPress, etc.)

**Benefits**:
- Real user feedback instead of mock data
- Automatic updates when new comments posted
- Authentic sentiment analysis results

**Estimated Effort**: 2-3 weeks

---

### 2. Real-Time Dashboard Updates

**Current State**: Manual refresh required
**Upgrade**: WebSocket-based live updates

**Implementation**:
- Install Socket.io: `npm install socket.io socket.io-client`
- Create WebSocket server in Express
- Emit events when analysis completes
- Frontend listens and auto-updates UI

**Code Example**:

```typescript
// Server
import { Server } from 'socket.io';
const io = new Server(httpServer, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  socket.on('subscribe-analysis', (analysisId) => {
    socket.join(`analysis-${analysisId}`);
  });
});

// After analysis completes
io.to(`analysis-${analysisId}`).emit('analysis-complete', analysis);

// Client
import { io } from 'socket.io-client';
const socket = io('https://your-app.replit.app');

socket.emit('subscribe-analysis', analysisId);
socket.on('analysis-complete', (data) => {
  queryClient.invalidateQueries(['analysis', analysisId]);
});
```

**Benefits**:
- Better UX with instant updates
- No manual refresh needed
- Progress bars for long analyses

**Estimated Effort**: 1 week

---

### 3. Export Functionality

**Upgrade**: PDF reports and CSV downloads

**Implementation**:
- **PDF Reports**: Use `jspdf` and `jspdf-autotable`
  ```typescript
  import jsPDF from 'jspdf';
  import autoTable from 'jspdf-autotable';
  
  const exportPDF = (analysis, comments) => {
    const doc = new jsPDF();
    doc.text('Sentiment Analysis Report', 20, 20);
    autoTable(doc, {
      head: [['Author', 'Comment', 'Sentiment', 'Likes']],
      body: comments.map(c => [c.author, c.text, c.sentiment, c.likes]),
    });
    doc.save(`analysis-${analysis.id}.pdf`);
  };
  ```

- **CSV Export**: Use `papaparse`
  ```typescript
  import Papa from 'papaparse';
  
  const exportCSV = (comments) => {
    const csv = Papa.unparse(comments);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'comments.csv';
    a.click();
  };
  ```

**Benefits**:
- Share insights with stakeholders
- Import data into Excel/Sheets
- Archive historical reports

**Estimated Effort**: 1 week

---

### 4. Advanced AI Features

**Upgrade**: Enhanced OpenAI capabilities

**Implementations**:
- **Comparative Analysis**: Compare sentiment across multiple URLs
- **Trend Detection**: Identify emerging topics over time
- **Automated Insights**: GPT-4 generates actionable recommendations
- **Question Answering**: Ask questions about your comment data
- **Sentiment Drivers**: Explain why comments are positive/negative

**Code Example**:

```typescript
async function generateInsights(analyses) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: 'You are a data analyst. Provide actionable insights from sentiment data.',
      },
      {
        role: 'user',
        content: `Analyze these ${analyses.length} content pieces and provide 3-5 key insights and recommendations: ${JSON.stringify(analyses)}`,
      },
    ],
  });
  return response.choices[0].message.content;
}
```

**Benefits**:
- Deeper understanding of audience
- Proactive recommendations
- Competitive intelligence

**Estimated Effort**: 2-3 weeks

---

### 5. Team Collaboration Features

**Upgrade**: Multi-user workspace with permissions

**Implementation**:
- Team accounts and invitations
- Role-based access control (Admin, Editor, Viewer)
- Shared analyses with comments/annotations
- Activity feed showing team actions
- @mentions and notifications

**Database Schema Additions**:
```typescript
teams {
  id: uuid
  name: string
  ownerId: string
  createdAt: timestamp
}

team_members {
  id: uuid
  teamId: string
  userId: string
  role: 'owner' | 'admin' | 'editor' | 'viewer'
  invitedAt: timestamp
}

analysis_shares {
  id: uuid
  analysisId: string
  teamId: string
  sharedBy: string
  sharedAt: timestamp
}
```

**Benefits**:
- Collaborate on insights
- Centralized analytics for organizations
- Permission management

**Estimated Effort**: 3-4 weeks

---

### 6. Mobile Application

**Upgrade**: React Native mobile app

**Implementation**:
- Use Expo for rapid development
- Share business logic with web app
- Push notifications for analysis completion
- Offline support with local caching
- Camera integration for QR code URL scanning

**Tech Stack**:
- React Native / Expo
- React Navigation
- React Query (same as web)
- Firebase Auth & Firestore (if migrated)

**Benefits**:
- Access insights on-the-go
- Push notifications for real-time alerts
- Wider platform reach

**Estimated Effort**: 6-8 weeks

---

### 7. Custom AI Model Training

**Upgrade**: Fine-tuned sentiment model for specific industries

**Implementation**:
- Collect domain-specific training data
- Fine-tune GPT-4o or use smaller models (BERT, RoBERTa)
- Deploy custom model endpoints
- A/B test against generic OpenAI models

**Use Cases**:
- E-commerce product reviews (specific product terminology)
- SaaS feedback (technical feature requests)
- Content creator analytics (creator-specific language)

**Benefits**:
- More accurate sentiment for niche domains
- Lower API costs with smaller models
- Faster inference times

**Estimated Effort**: 4-6 weeks

---

### 8. Automated Alerts & Monitoring

**Upgrade**: Proactive notification system

**Implementation**:
- Set sentiment thresholds (e.g., alert if negative > 40%)
- Email/SMS notifications via Twilio or SendGrid
- Slack/Discord integration for team alerts
- Daily/weekly summary reports

**Code Example**:

```typescript
async function checkSentimentThreshold(analysis) {
  const negativePercent = (analysis.negativeCount / analysis.totalComments) * 100;
  
  if (negativePercent > 40) {
    await sendAlert({
      type: 'high_negative_sentiment',
      analysis,
      message: `Analysis ${analysis.id} has ${negativePercent}% negative sentiment`,
    });
  }
}
```

**Benefits**:
- Immediate awareness of issues
- Prevent reputation damage
- Data-driven decision making

**Estimated Effort**: 2 weeks

---

## Potential Next Steps

### Immediate (1-2 months)
1. ✅ **Real-time updates** - Improve UX significantly
2. ✅ **Export functionality** - Requested by enterprise users
3. ✅ **Advanced AI features** - Differentiate from competitors

### Short-term (3-6 months)
4. ✅ **Real comment scraping** - Move from MVP to production
5. ✅ **Team collaboration** - Enable B2B sales
6. ✅ **Automated alerts** - Increase user retention

### Medium-term (6-12 months)
7. ✅ **Mobile application** - Expand platform reach
8. ✅ **Firebase migration** - Improve scalability (optional)
9. ✅ **Looker Studio integration** - Enterprise analytics
10. ✅ **Custom AI models** - Industry-specific solutions

### Long-term (12+ months)
11. ✅ **White-label solution** - SaaS for agencies
12. ✅ **API access** - Developer platform
13. ✅ **Integrations marketplace** - Connect with CRM/marketing tools
14. ✅ **Predictive analytics** - ML models for trend forecasting
15. ✅ **Multi-language support** - Global expansion

---

## Implementation Priority Matrix

| Feature | Impact | Effort | Priority | ROI |
|---------|--------|--------|----------|-----|
| Real-time updates | High | Low | 1 | ⭐⭐⭐⭐⭐ |
| Export functionality | High | Low | 2 | ⭐⭐⭐⭐⭐ |
| Real comment scraping | High | Medium | 3 | ⭐⭐⭐⭐ |
| Advanced AI features | Medium | Medium | 4 | ⭐⭐⭐⭐ |
| Automated alerts | Medium | Low | 5 | ⭐⭐⭐⭐ |
| Team collaboration | High | High | 6 | ⭐⭐⭐ |
| Looker Studio | Medium | Medium | 7 | ⭐⭐⭐ |
| Mobile app | Medium | High | 8 | ⭐⭐⭐ |
| Firebase migration | Low | High | 9 | ⭐⭐ |
| Custom AI models | Medium | High | 10 | ⭐⭐ |

**Recommendation**: Focus on high-impact, low-effort features first (real-time updates, exports, alerts) to maximize user satisfaction quickly, then tackle real comment scraping to transition from MVP to production-ready platform.
