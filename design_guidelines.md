# Comment Clarity Design Guidelines

## Design Approach

**Selected Approach:** Design System (Data-Dense Analytics)

**Primary References:**
- Linear's clean, data-focused interface patterns
- Stripe Dashboard's professional analytics presentation
- Notion's organized content hierarchy

**Core Principle:** Clarity over decoration. Every element serves to surface insights quickly and enable efficient data analysis.

---

## Typography System

**Font Stack:**
- Primary: Inter (Google Fonts) - exceptional readability for data
- Monospace: JetBrains Mono - for metrics, timestamps, URLs

**Hierarchy:**
- Page Titles: text-3xl font-semibold
- Section Headers: text-xl font-semibold
- Card Titles: text-base font-semibold
- Body Text: text-sm
- Metadata/Labels: text-xs font-medium uppercase tracking-wide
- Numbers/Metrics: text-2xl to text-4xl font-bold (tabular numbers)

---

## Layout & Spacing System

**Tailwind Units:** Consistently use 4, 6, 8, 12, 16, 20, 24 for spacing (p-4, gap-6, mt-8, etc.)

**Page Structure:**
```
┌─────────────────────────────────────┐
│  Sidebar (w-64)    │  Main Content  │
│  - Navigation      │  - Header      │
│  - User Profile    │  - Breadcrumbs │
│  - Quick Stats     │  - Content     │
└─────────────────────────────────────┘
```

**Container Strategy:**
- Sidebar: Fixed width 256px (w-64), full height
- Main content: max-w-7xl with px-6 py-8
- Dashboard cards: Grid system using gap-6
- Forms: max-w-2xl centered

**Responsive Breakpoints:**
- Mobile (base): Sidebar collapses to hamburger menu, single column layout
- Tablet (md:): Sidebar toggleable, 2-column card grids
- Desktop (lg:): Persistent sidebar, 3-column layouts for analytics cards

---

## Component Library

### Navigation
**Sidebar Navigation:**
- Persistent left sidebar with logo at top
- Navigation items: py-3 px-4 with icon (Heroicons) + label
- Active state: Subtle left border indicator (border-l-4)
- Sections separated by pt-8 mb-2 headings

**Top Bar:**
- Breadcrumb navigation: text-sm with slash separators
- Right-aligned: User menu dropdown + notifications icon
- Height: h-16 with border-b

### Dashboard Cards
**Analytics Card Structure:**
```
Card Container: rounded-lg border p-6
├─ Header Row: flex justify-between items-start mb-4
│  ├─ Title + Icon
│  └─ Dropdown menu (period selector)
├─ Primary Metric: Large number display
├─ Chart/Visualization: h-48 to h-64
└─ Footer: Trend indicator + comparison text (text-xs)
```

**Metric Display Cards:**
- Compact cards: p-4 rounded-lg border
- Metric number: text-3xl font-bold mb-1
- Label: text-sm opacity-75
- Change indicator: Small badge with +/- percentage

### Data Visualization

**Chart Specifications:**
- Library: Chart.js or Recharts for React integration
- Chart heights: h-48 (compact), h-64 (standard), h-96 (detailed)
- Grid: Subtle gridlines, no heavy borders
- Data points: Clear markers, hover tooltips
- Legend: Bottom or right placement, text-xs

**Sentiment Distribution:**
- Horizontal bar chart or donut chart
- Three segments: Positive, Neutral, Negative
- Percentage labels inside segments
- Total count displayed in center (donut) or below (bar)

**Timeline/Trend Charts:**
- Line charts for sentiment over time
- Area charts for volume metrics
- X-axis: Timestamps, Y-axis: Percentage or count
- Smooth curves, subtle gradients under lines

### Forms & Input

**URL Input Section:**
- Large centered input field: h-12 rounded-lg border-2
- Placeholder: "Paste YouTube, Instagram, or blog URL..."
- Submit button: h-12 px-8 rounded-lg font-semibold
- Platform icon detection: Auto-show Instagram/YouTube icon on valid URL

**Form Fields:**
- Label: text-sm font-medium mb-2
- Input: h-10 px-4 rounded-md border
- Error states: border-red-300 with text-xs error message below
- Success: Checkmark icon, subtle green border

### Data Tables

**Comment List Table:**
- Alternating row treatment (subtle striping)
- Columns: Avatar | Comment Text | Sentiment Badge | Timestamp | Actions
- Row height: Comfortable py-4
- Sentiment badges: Inline pills (px-3 py-1 rounded-full text-xs font-medium)
- Pagination: Bottom-aligned, simple prev/next + page numbers
- Search/Filter bar: Top of table, h-10 with search icon

### Loading & Empty States

**Loading:**
- Skeleton screens matching card structure
- Pulse animation on placeholder boxes
- Spinner icon for inline loading (icon-spin from Heroicons)

**Empty State:**
- Centered illustration placeholder: max-w-sm
- Text: "No comments analyzed yet"
- Primary CTA button below
- Helpful tip text: text-sm opacity-75

### Modals & Overlays

**Modal Structure:**
- Backdrop: Semi-transparent overlay
- Modal: max-w-2xl rounded-xl p-6
- Header: text-xl font-semibold mb-4 with close button (×)
- Content: Scrollable if needed (max-h-[70vh])
- Footer: flex justify-end gap-3 for action buttons

---

## Page-Specific Layouts

### Login/Authentication
- Centered card: max-w-md
- Logo at top (mb-8)
- Form inputs stacked with gap-4
- OAuth buttons: Full width with provider icon
- Footer link: "Don't have an account? Sign up"

### Dashboard (Home)
**Layout:**
- Top row: 4 metric cards (grid-cols-4) showing total comments, avg sentiment, trending topic, analysis count
- Second row: Large sentiment distribution chart (col-span-2) + Recent comments list (col-span-1)
- Third row: Timeline trend chart (full width)
- Sidebar: Quick filters (date range, platform selector)

### Analysis Detail Page
- Breadcrumb: Dashboard > Analysis > [URL]
- Header card: Source URL, platform icon, analysis date, total comments
- Three-column grid:
  - Left: Sentiment breakdown + key metrics
  - Center: AI Summary box (prose max-w-none)
  - Right: Top positive/negative comments
- Bottom section: Full comment table with sentiment filtering

### Admin Panel
- Table-heavy layout
- Bulk actions toolbar: Checkbox select all, delete, export buttons
- Status badges: "Pending", "Completed", "Failed"
- Click row to expand details

---

## Iconography

**Icon Library:** Heroicons (via CDN)

**Usage:**
- Navigation: 20px icons (w-5 h-5)
- Buttons: 16px icons (w-4 h-4)
- Metric cards: 24px icons (w-6 h-6)
- Empty states: 48px illustrations (w-12 h-12)

**Common Icons:**
- Dashboard: chart-bar
- Analysis: document-magnifying-glass
- Settings: cog-6-tooth
- User: user-circle
- Sentiment: face-smile (positive), face-frown (negative), minus-circle (neutral)

---

## Accessibility

- All interactive elements: min-h-10 for touch targets
- Form inputs: Associated labels with for/id matching
- Focus states: ring-2 ring-offset-2 on all interactive elements
- Skip to main content link
- ARIA labels on icon-only buttons
- Keyboard navigation: Full tab order, Enter/Space activation

---

## Images

**No hero images** - This is a data-focused application. Visual emphasis on charts and metrics, not marketing imagery.

**Avatar placeholders:** Use for user profiles and comment authors (circular, 32px or 40px)

**Platform logos:** Small inline icons (16px) next to URLs to indicate source (YouTube, Instagram, blog favicon)

---

## Animation Principles

**Minimal, purposeful motion:**
- Page transitions: None (instant)
- Card hover: Subtle lift (translate-y-[-2px])
- Button clicks: Scale down slightly (scale-95 active state)
- Chart animations: 300ms ease-in on data load
- Modal entry: Fade in backdrop, slide up modal (200ms)

**No scroll animations, parallax, or decorative motion** - Maintain focus on data analysis workflow.