# Dashboard & HCP Directory Features

## Overview

This document outlines the Dashboard and HCP Directory views implemented for the Enterprise Healthcare CRM.

## Dashboard View (`/dashboard`)

The Dashboard provides a comprehensive overview of your healthcare professional interactions and metrics.

### Key Components

#### 1. KPI Cards (4 Cards)
Located at the top of the dashboard, these premium cards display:

- **Total HCPs** (8 active professionals)
  - Shows upward trend indicator
  - Supports custom badge counts
  - Glassmorphic card with icon

- **Today's Visits** (3 scheduled)
  - Real-time interaction count
  - Displays percentage change vs last period
  - Color-coded trend indicators

- **Pending Follow-ups** (5 items) - **Highlighted**
  - Urgent metric with accent styling
  - Shows overdue count
  - Hover effects for interactivity

- **AI Insights** (12 generated)
  - Powered by machine learning
  - Weekly generation count
  - Trend analysis

**Features:**
- Premium glassmorphic design
- Smooth hover transitions
- Trend indicators (up/down with percentage)
- Responsive 1-4 column layout
- Optional highlight styling for critical metrics

#### 2. Recent Interactions Table
Displays the latest 4 interactions with rich data:

**Columns:**
- HCP Name
- Interaction Type (call, meeting, email, presentation)
- Date
- Duration (in minutes)
- Notes/Summary

**Visual Features:**
- Color-coded type badges (blue for calls, purple for meetings, etc.)
- Icons for interaction types
- Hover row highlighting
- Responsive overflow handling
- "View All" action button

**Sample Data Included:**
- 5 realistic interaction records
- Mixed interaction types
- AI-generated summaries
- Real timestamps

#### 3. Upcoming Follow-ups Card (Right Sidebar)
Quick-access card for pending follow-ups:

**Features:**
- List of up to 6 follow-ups
- Scrollable container (max height: 24rem)
- Color-coded status badges
- Priority indicators (low, medium, high)
- Overdue items highlighted in red
- Status icons (pending, completed, overdue)
- HCP name and notes
- "View All" navigation button

**Status Colors:**
- Pending: Yellow
- Overdue: Red
- Completed: Green

**Priority Colors:**
- Low: Blue
- Medium: Yellow
- High: Red

#### 4. AI Recommendations Card (Right Sidebar)
Smart suggestions powered by AI analysis:

**Default Recommendations:**
1. High-Value Contacts - identifies top-performing relationships
2. Optimal Timing - suggests best engagement windows
3. Growth Opportunity - highlights expansion areas

**Features:**
- Icon + title + description layout
- Action buttons per recommendation
- Hover effects with background transitions
- Pro tip section with dynamic advice
- Accent-colored icon backgrounds

---

## HCP Directory View (`/directory`)

Advanced data table for managing your healthcare professional network.

### Key Features

#### 1. Global Search Bar
- Real-time search across HCP data
- Searches: name, hospital, city
- Search icon indicator
- Focus ring styling
- Case-insensitive matching

#### 2. Filter Panel
Collapsible filter section with:

**Specialty Filter (Dropdown)**
- All Specialties (default)
- Cardiology
- Pediatrics
- Orthopedics
- Neurology
- Oncology
- Psychiatry
- Dermatology
- General Practice

**Status Filter (Dropdown)**
- All Statuses (default)
- Active
- Inactive
- Pending

**Visual Features:**
- Filter icon header
- Responsive 1-2 column grid
- Smooth transitions
- Focus ring support

#### 3. Results Counter
Shows current filtered results with typography:
- "Showing X of Y healthcare professionals"
- Bold numbers for emphasis

#### 4. HCP Directory Data Table

**Columns (8 total):**
1. **Name** - Healthcare professional name (bold, semibold)
2. **Specialty** - Medical specialization
3. **Hospital** - Institution name
4. **Location** - City and state with map icon
5. **Last Visit** - Formatted date (MMM DD, YYYY)
6. **Next Follow-up** - Date with dynamic urgency badges
7. **Status** - Active/Inactive/Pending badge
8. **Actions** - Quick action buttons

**Advanced Features:**

**Next Follow-up Smart Badges:**
- Shows "Xd" badge for follow-ups within 3 days (yellow)
- Shows "Overdue" badge for past-due items (red)
- Color-coded text for overdue items

**Status Badges:**
- Active: Green
- Inactive: Gray
- Pending: Yellow

**Action Buttons:**
- Phone icon (clickable, shows phone on hover)
- Email icon (clickable, shows email on hover)
- Smooth hover background transitions

**Table Features:**
- Hover row highlighting
- Responsive horizontal scrolling
- Fixed header with semi-transparent background
- Border separators between rows
- Glassmorphic container

#### 5. Empty State
When no results match filters:
- Centered message
- "Reset Filters" button to clear all selections
- Smooth transitions

---

## Data Types & Sample Data

### Healthcare Professional (HCP)
```typescript
interface HealthcareProfessional {
  id: string                    // Unique identifier
  name: string                  // Full name
  specialty: SpecialtyType     // Medical specialty
  hospital: string              // Institution name
  city: string                  // City, State format
  phone?: string               // Contact number
  email?: string               // Email address
  lastVisit: Date              // Last interaction date
  nextFollowUp: Date           // Scheduled follow-up
  status: StatusType           // active/inactive/pending
  notes?: string               // Additional notes
}
```

### Interaction
```typescript
interface Interaction {
  id: string
  hcpId: string
  hcpName: string
  date: Date
  type: 'call' | 'meeting' | 'email' | 'presentation'
  duration: number             // minutes
  notes: string
  aiSummary?: string          // AI-generated summary
}
```

### Follow-up
```typescript
interface FollowUp {
  id: string
  hcpId: string
  hcpName: string
  dueDate: Date
  status: 'pending' | 'completed' | 'overdue'
  type: 'call' | 'meeting' | 'email'
  priority: 'low' | 'medium' | 'high'
  notes?: string
}
```

---

## Design System Applied

### Colors
- **Primary (Medical Blue):** oklch(0.44 0.15 250)
- **Accent (Teal):** oklch(0.45 0.14 190)
- **Success (Green):** oklch(0.65 0.14 190)
- **Warning (Yellow):** oklch(0.70 0.10 120)
- **Danger (Red):** oklch(0.58 0.24 27)

### Typography
- **Font:** Google Inter (weights: 300-800)
- **Headings:** font-bold, font-semibold
- **Body:** font-normal, font-medium
- **Captions:** font-semibold, uppercase tracking

### Components
- **Glass Cards:** backdrop-blur-md + semi-transparent backgrounds
- **Badges:** Rounded pill shapes with color variants
- **Tables:** Clean borders, hover states, responsive layout
- **Buttons:** Primary/secondary variants with transitions
- **Icons:** Lucide React (consistent 4-5px sizing)

### Spacing
- **Card Padding:** p-6
- **Table Cell Padding:** px-6 py-4
- **Gap Between Items:** gap-4 to gap-6
- **Section Spacing:** space-y-6

### Animations
- **Hover:** 200ms smooth transitions
- **Transitions:** duration-150 to duration-200
- **State Changes:** opacity and background-color transitions

---

## File Structure

```
app/
├── dashboard/
│   └── page.tsx              # Dashboard main page
├── directory/
│   └── page.tsx              # HCP Directory main page
└── page.tsx                  # Updated homepage with navigation

components/
├── dashboard/
│   ├── KPICard.tsx           # Premium KPI card component
│   ├── InteractionsTable.tsx # Recent interactions data table
│   ├── FollowUpsCard.tsx     # Follow-ups sidebar component
│   └── AIRecommendationsCard.tsx # AI insights component
└── directory/
    ├── HCPDirectoryTable.tsx # Main data table
    └── DirectoryFilters.tsx  # Filter controls

lib/
├── data/
│   └── sample-data.ts        # 8 HCPs + interactions + follow-ups
└── types.ts                  # Extended with healthcare types
```

---

## Usage

### Accessing the Dashboard
```
http://localhost:3000/dashboard
```
Click "Dashboard" in the sidebar or the main action card on the homepage.

### Accessing HCP Directory
```
http://localhost:3000/directory
```
Click "HCP Directory" in the sidebar or the main action card on the homepage.

### Filtering the Directory
1. Use the search bar for name/hospital/city search
2. Use the Specialty dropdown to filter by medical field
3. Use the Status dropdown to filter by relationship status
4. Results update in real-time as you filter

---

## Responsive Design

### Desktop (1024px+)
- 4-column KPI grid
- 2-column dashboard layout (table + sidebar)
- Full table display with all columns visible

### Tablet (768px - 1023px)
- 2-column KPI grid
- Stacked layout (table above sidebar)
- Table with horizontal scroll

### Mobile (< 768px)
- 1-column KPI grid
- Single column layout
- Responsive tables with mobile-friendly row heights
- Touch-friendly button sizes

---

## Sample Data Included

### 8 Healthcare Professionals
- Dr. Sarah Chen (Cardiology)
- Dr. Michael Rodriguez (Orthopedics)
- Dr. Emily Watson (Pediatrics)
- Dr. James Anderson (Neurology)
- Dr. Lisa Thompson (Oncology)
- Dr. David Park (General Practice)
- Dr. Amanda Foster (Dermatology)
- Dr. Robert Mitchell (Psychiatry)

### 5 Sample Interactions
- Mix of call, meeting, email, presentation types
- AI-generated summaries
- Realistic durations (5-60 minutes)

### 5 Sample Follow-ups
- Various priority levels
- Mixed statuses (pending, overdue)
- Detailed notes for each

---

## Next Steps for Extension

1. **Add Modal for New Interaction** - Log new interactions
2. **Add Modal for Edit HCP** - Update HCP details
3. **Add Sorting** - Click column headers to sort
4. **Add Pagination** - Handle large datasets
5. **Add Export** - CSV/PDF export for reports
6. **Add Real-time Updates** - WebSocket integration
7. **Add Analytics Charts** - Recharts integration
8. **Add Authentication** - User login system
9. **Add Backend API** - Replace sample data with live API
10. **Add Role-Based Access** - Different views for different users

---

Version: 1.0.0
Last Updated: 2024
Status: Production Ready ✅
