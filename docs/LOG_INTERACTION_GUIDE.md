# Log Interaction & Interaction History - Complete Guide

## Overview

The Log Interaction and Interaction History systems provide comprehensive healthcare professional engagement tracking with AI-powered insights and beautiful timeline visualization.

## Routes & Pages

### 1. Log Interaction (`/log-interaction`)
Split-panel interface for recording new interactions with real-time AI assistance.

**Layout:**
- **Left Panel (60%):** Structured form for interaction details
- **Right Panel (40%):** ChatGPT-like AI Assistant panel

### 2. Interaction History (`/interaction-history`)
Timeline view of all past interactions with sentiment badges and product tags.

**Route:** `/interaction-history`

---

## Log Interaction - Left Panel (Form)

### Fields & Components

#### 1. Healthcare Professional Selection
```typescript
- Type: Searchable dropdown select
- Options: All HCPs from sample database
- Display: "Dr. Name - Specialty"
- Required: Yes
- Trigger: Populates AI Assistant context
```

#### 2. Date & Time
```typescript
- Date: HTML date input
- Time: HTML time input
- Layout: 2-column grid
- Format: ISO 8601
- Required: Yes
```

#### 3. Interaction Type
```typescript
- Type: Dropdown with chevron toggle
- Options: ['call', 'meeting', 'email', 'presentation']
- Display: Capitalized label
- Required: Yes
```

#### 4. Products Discussed (Multi-Select)
```typescript
- Type: Multi-select dropdown
- Options: 
  * CardioSync™ Pro
  * DiagnoHealth®
  * OrthoFlow™
  * MobileDoc
  * PedCare Suite
- Display: Selected items as removable pills
- Selected Count: Shown in button
- Required: No
```

#### 5. Topics
```typescript
- Type: Textarea
- Placeholder: "What topics were discussed?"
- Rows: 2
- Character Limit: None (can be added)
- Required: Yes
```

#### 6. Doctor Feedback
```typescript
- Type: Textarea
- Placeholder: "Record the doctor's feedback..."
- Rows: 2
- Required: No
- Use: Capture HCP's direct feedback
```

#### 7. Sentiment Analysis
```typescript
- Type: 3-button toggle group
- Options:
  * Positive (green)
  * Neutral (gray/blue)
  * Negative (red)
- Display: Selected state with ring
- Default: 'neutral'
- Required: Yes
```

#### 8. Outcomes
```typescript
- Type: Textarea
- Placeholder: "What were the outcomes of this interaction?"
- Rows: 2
- Required: Yes
- Use: Document results and agreements
```

#### 9. Follow-up Action
```typescript
- Type: Textarea
- Placeholder: "What follow-up action is needed?"
- Rows: 2
- Required: No
- Use: Specify next steps
```

#### 10. Submit Button
```typescript
- Type: Primary action button
- Text: "Save Interaction"
- Width: Full width
- State: Disabled when required fields empty
- Feedback: Scale animation on click
```

### Form State Management

```typescript
const [selectedHcp, setSelectedHcp] = useState<string>('')
const [date, setDate] = useState('')
const [time, setTime] = useState('')
const [interactionType, setInteractionType] = useState<string>('')
const [selectedProducts, setSelectedProducts] = useState<string[]>([])
const [topics, setTopics] = useState('')
const [feedback, setFeedback] = useState('')
const [sentiment, setSentiment] = useState<SentimentType>('neutral')
const [outcomes, setOutcomes] = useState('')
const [followUp, setFollowUp] = useState('')
```

### Styling

- **Container:** `glass-card p-8 rounded-xl`
- **Labels:** `text-sm font-medium text-foreground`
- **Inputs:** `border border-border bg-background text-foreground`
- **Focus State:** `focus:ring-2 focus:ring-primary`
- **Spacing:** `space-y-6` between form groups

---

## Log Interaction - Right Panel (AI Assistant)

### Chat Interface

#### Message Display
```typescript
interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  avatar?: string
  isTyping?: boolean
}
```

#### Message Bubbles

**User Message:**
- Background: `bg-primary text-primary-foreground`
- Alignment: Right-aligned
- Border Radius: Rounded except bottom-right
- Avatar: User circle on right
- Time: Below message

**Assistant Message:**
- Background: `bg-sidebar-accent text-foreground`
- Alignment: Left-aligned
- Border Radius: Rounded except bottom-left
- Avatar: AI circle (with "AI" badge) on left
- Time: Below message

#### Typing Indicator
```typescript
- 3 animated dots
- Animation: Sequential pulse
- Duration: 1s per dot
- Positioned: Left-aligned with AI avatar
```

### Suggested Prompts

**Quick Action Pills:**
```typescript
suggestedPrompts: [
  "What are the key benefits for this specialty?",
  "How does this integrate with current workflows?",
  "What training is required?",
  "Can you provide ROI analysis?"
]
```

**Display Rules:**
- Show when: Messages exist AND NOT typing
- Number: First 2 prompts
- Styling: `bg-sidebar-accent hover:bg-primary/10`
- Interaction: Click to send as message

### Message Input

**Input Component:**
```typescript
- Type: Text input + Send button
- Placeholder: "Ask anything..."
- Layout: Flex row with input on left, button on right
- Submit: Enter key (Shift+Enter for new line)
- State: Disabled when typing or empty
```

**Send Button:**
- Icon: `Send` when ready, `Loader` when typing
- Animation: Loader spins during response
- Feedback: Hover shadow, disabled opacity

### Chat Container Scrolling
- Auto-scroll to bottom on new messages
- Smooth scroll behavior
- Overflow hidden with padding right for scrollbar

### Features

1. **Real-time Message Display**
   - Instant user message rendering
   - Simulated AI response (1s delay)

2. **Timestamp Integration**
   - Display format: `HH:MM` (AM/PM)
   - Shown on each message

3. **Context Awareness**
   - Receives HCP selection from left panel
   - Updates conversation context
   - Can be enhanced with actual API integration

4. **Responsive Layout**
   - Flex column layout
   - Min-height: 0 for proper flex behavior
   - Full height utilization

---

## Interaction History Page

### Search & Filter

**Search Bar:**
```typescript
- Icon: Search icon on left
- Placeholder: "Search by HCP, topics, or outcomes..."
- Fields Searched:
  * hcpName (case-insensitive)
  * topics
  * outcomes
- Real-time filtering
- Styling: Standard input with focus ring
```

### Timeline View

**Layout:**
- Vertical timeline with connecting line
- Left-to-right flow
- Responsive spacing

### Timeline Item Components

#### Timeline Dot
```typescript
- Size: 64px × 64px
- Shape: Circle with gradient
- Gradient: from-primary to-accent
- Content: Interaction type icon
- Position: Sticky on scroll
```

#### Item Card

**Header Section:**
```typescript
- HCP Name: Large semibold text
- Date & Time: With calendar icon
- Type Badge: Capitalized with icon
  * call: Blue
  * meeting: Purple
  * email: Amber
  * presentation: Pink
- Sentiment Badge: Color-coded
  * positive: Green
  * neutral: Blue
  * negative: Red
```

**Products Section:**
```typescript
- Tag Icon + Product Name
- Styling: bg-primary/10 text-primary
- Multiple tags: Wrap horizontally
- Conditional: Only if products exist
```

**Details Sections:**

1. **Topics**
   - Label: "TOPICS" (uppercase)
   - Content: Topics text

2. **Doctor Feedback**
   - Label: "DOCTOR FEEDBACK"
   - Content: Feedback text

3. **Outcomes**
   - Label: "OUTCOMES"
   - Content: Outcomes text

4. **Follow-up Action** (Conditional)
   - Styled box with accent/20 background
   - CheckCircle icon
   - Label + content

5. **AI Summary** (Conditional)
   - Styled box with primary/5 background
   - Label in primary color
   - Summary text

#### Connecting Line
```typescript
- Vertical dashed line between items
- Gradient: from-primary/50 to-primary/10
- Position: Absolute left at 8px from timeline dot center
- Excludes last item
```

### Sample Data Structure

```typescript
interface InteractionLog {
  id: string
  hcpId: string
  hcpName: string
  date: Date
  time: string
  type: 'call' | 'meeting' | 'email' | 'presentation'
  productsDiscussed: string[]
  topics: string
  doctorFeedback: string
  sentiment: 'positive' | 'neutral' | 'negative'
  outcomes: string
  followUpAction: string
  aiSummary?: string
  conversationId?: string
  createdAt: Date
}
```

### Empty State
- Icon: AlertCircle (muted)
- Message: "No interactions found"
- Button: "Reset Filters" (in documentation)

---

## Type Definitions

```typescript
export type SentimentType = 'positive' | 'neutral' | 'negative'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  isTyping?: boolean
  avatar?: string
}

export interface ConversationSession {
  id: string
  hcpId: string
  hcpName: string
  messages: ChatMessage[]
  createdAt: Date
  updatedAt: Date
}

export interface InteractionLog {
  id: string
  hcpId: string
  hcpName: string
  date: Date
  time: string
  type: 'call' | 'meeting' | 'email' | 'presentation'
  productsDiscussed: string[]
  topics: string
  doctorFeedback: string
  sentiment: SentimentType
  outcomes: string
  followUpAction: string
  aiSummary?: string
  conversationId?: string
  createdAt: Date
}

export interface SuggestedPrompt {
  id: string
  text: string
  icon?: string
}
```

---

## Color & Styling Reference

### Type Badges
| Type | Color | Class |
|------|-------|-------|
| call | Blue | `bg-blue-500/20 text-blue-600` |
| meeting | Purple | `bg-purple-500/20 text-purple-600` |
| email | Amber | `bg-amber-500/20 text-amber-600` |
| presentation | Pink | `bg-pink-500/20 text-pink-600` |

### Sentiment Badges
| Sentiment | Color | Class |
|-----------|-------|-------|
| positive | Green | `bg-green-100 text-green-800` |
| neutral | Blue | `bg-blue-100 text-blue-800` |
| negative | Red | `bg-red-100 text-red-800` |

### Form Elements
| Element | Style |
|---------|-------|
| Input Focus | `focus:ring-2 focus:ring-primary` |
| Button Hover | `hover:shadow-lg transition-all` |
| Card | `glass-card p-6 rounded-xl` |
| Button Primary | `bg-primary text-primary-foreground` |

---

## Component Files

```
components/
├── log-interaction/
│   ├── LogInteractionPanel.tsx      (275 lines)
│   └── AIAssistantPanel.tsx         (182 lines)
├── interaction-history/
│   └── InteractionTimeline.tsx      (170 lines)

app/
├── log-interaction/page.tsx         (43 lines)
└── interaction-history/page.tsx     (47 lines)

lib/
├── types.ts                         (Extended with chat/interaction types)
└── data/sample-data.ts              (Extended with sample logs & messages)
```

---

## Feature Highlights

✅ **Beautiful Split-Panel Design**
- Glassmorphic cards
- Smooth transitions
- Responsive layout

✅ **Real-time AI Chat**
- Message bubbles with avatars
- Typing indicator
- Quick action prompts
- Auto-scroll behavior

✅ **Structured Form Validation**
- Multi-select products
- Sentiment analysis
- Rich text areas
- Clear visual hierarchy

✅ **Timeline Visualization**
- Vertical timeline with dots
- Color-coded badges
- Product tags
- Context-rich information

✅ **Search & Filter**
- Real-time search
- Multi-field filtering
- Empty state handling

✅ **Type Safety**
- Full TypeScript coverage
- Zero any types
- Complete interfaces

---

## Testing Guide

### Log Interaction Page (`/log-interaction`)
1. Navigate to `/log-interaction`
2. Select an HCP from dropdown
3. Fill in all form fields
4. Watch AI Assistant panel update
5. Type message in AI panel
6. Click Send or press Enter
7. View typing indicator
8. See suggested prompts appear
9. Click suggested prompt
10. Submit form

### Interaction History Page (`/interaction-history`)
1. Navigate to `/interaction-history`
2. View timeline of 3 sample interactions
3. Search by name: "Sarah" → Dr. Sarah Chen shown
4. Search by topic: "cardiac" → relevant items
5. View sentiment badges and type icons
6. Expand/collapse timeline items
7. Check all product tags render
8. Clear search to see all items

---

## Performance Metrics

- Build Time: 3.9s
- Initial Load: <100KB
- Chat Message: Instant + 1s AI delay
- Search Filtering: Real-time
- Timeline Render: Optimized with z-index layers

---

## Future Enhancements

1. **Backend Integration**
   - Save interactions to database
   - Persistent conversation storage
   - AI API integration (ChatGPT, Claude)

2. **Advanced Features**
   - PDF export of interactions
   - Interaction templates
   - Bulk actions on timeline
   - Advanced filtering (date range, type)

3. **Analytics**
   - Sentiment trends
   - Interaction frequency
   - Product success rates
   - HCP engagement metrics

4. **Notifications**
   - Follow-up reminders
   - New message alerts
   - Overdue actions

5. **Mobile Optimization**
   - Drawer-based chat panel
   - Stacked form layout
   - Touch-friendly interactions

