/**
 * Core types for Enterprise Healthcare CRM
 */

export type ThemeMode = 'light' | 'dark' | 'system'

export interface SidebarState {
  isOpen: boolean
  isCollapsed: boolean
}

export interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  href: string
  badge?: number | string
  tooltip?: string
}

export interface NotificationItem {
  id: string
  title: string
  description: string
  timestamp: Date
  read: boolean
  type: 'info' | 'warning' | 'success' | 'error'
}

export interface UserProfile {
  id: string
  name: string
  email: string
  avatar?: string
  role: string
  department?: string
}

export interface ThemeContextType {
  theme: ThemeMode
  isDark: boolean
  setTheme: (theme: ThemeMode) => void
  toggleTheme: () => void
}

export interface SidebarContextType {
  isOpen: boolean
  isCollapsed: boolean
  toggle: () => void
  collapse: () => void
  expand: () => void
}

// Healthcare Professional Data Types
export type SpecialtyType =
  | 'Cardiology'
  | 'Pediatrics'
  | 'Orthopedics'
  | 'Neurology'
  | 'Oncology'
  | 'Psychiatry'
  | 'Dermatology'
  | 'General Practice'

export type StatusType = 'active' | 'inactive' | 'pending'

export interface HealthcareProfessional {
  id: string
  name: string
  specialization: SpecialtyType
  hospital: string
  city: string
  phone?: string
  email?: string
  lastVisit: Date
  nextFollowUp: Date
  status: StatusType
  notes?: string
}

export interface Interaction {
  id: string
  hcpId: string
  hcpName: string
  date: Date
  type: 'call' | 'meeting' | 'email' | 'presentation'
  duration: number
  notes: string
  productsDiscussed: string[]
  sentiment: string
  outcomes: string
  topics: string
  doctorFeedback: string
  followUpAction: string
  aiSummary?: string
}

export interface FollowUp {
  id: string
  hcpId: string
  hcpName: string
  dueDate: Date
  status: 'pending' | 'completed' | 'overdue'
  type: 'call' | 'meeting' | 'email'
  priority: 'low' | 'medium' | 'high'
  notes?: string
}

export interface KPIData {
  totalHCPs: number
  todayVisits: number
  pendingFollowUps: number
  aiInsights: number
}

// Chat and AI Assistant Types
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
  hcp_id: string
  hcpName: string
  date: string 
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
  created_at: Date
  interraction_type: string
  notes: string
}

export interface SuggestedPrompt {
  id: string
  text: string
  icon?: string
}

// Follow-ups Kanban Types
export type FollowUpStatus = 'today' | 'tomorrow' | 'upcoming' | 'completed'

export interface KanbanCard {
  id: string
  hcpId: string
  hcpName: string
  specialty?: string
  title: string
  description: string
  dueDate: Date
  priority: 'low' | 'medium' | 'high'
  status: FollowUpStatus
  tags?: string[]
  assignee?: string
}

// Analytics Types
export interface ChartData {
  label: string
  value: number
  percentage?: number
}

export interface AnalyticsMetrics {
  visitsPerWeek: ChartData[]
  sentimentDistribution: {
    positive: number
    neutral: number
    negative: number
  }
  productFrequency: ChartData[]
  totalVisits: number
  avgSentimentScore: number
  topProduct: string
}
