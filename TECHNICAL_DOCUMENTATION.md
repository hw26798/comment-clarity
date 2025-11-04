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
