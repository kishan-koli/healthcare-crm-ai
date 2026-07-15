'use client'

import Link from 'next/link'
import MainLayout from '@/components/layout/MainLayout'
import { LayoutDashboard, Users, BarChart3 } from 'lucide-react'

export default function Home() {
  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">
            Welcome to HealthCRM
          </h1>
          <p className="text-lg text-muted-foreground">
            Enterprise AI-First CRM for Healthcare Professionals
          </p>
        </div>

        {/* Primary Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link href="/dashboard">
            <div className="glass-card p-8 rounded-lg hover:shadow-lg transition-all duration-200 cursor-pointer group h-full">
              <div className="flex items-center justify-center w-14 h-14 rounded-lg bg-primary/20 mb-4 group-hover:bg-primary/30 transition-all">
                <LayoutDashboard className="w-7 h-7 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Dashboard</h2>
              <p className="text-muted-foreground">
                View KPI metrics, recent interactions, follow-ups, and AI-powered recommendations.
              </p>
            </div>
          </Link>

          <Link href="/directory">
            <div className="glass-card p-8 rounded-lg hover:shadow-lg transition-all duration-200 cursor-pointer group h-full">
              <div className="flex items-center justify-center w-14 h-14 rounded-lg bg-accent/20 mb-4 group-hover:bg-accent/30 transition-all">
                <Users className="w-7 h-7 text-accent" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">HCP Directory</h2>
              <p className="text-muted-foreground">
                Search, filter, and manage your healthcare professional network with rich data.
              </p>
            </div>
          </Link>

          <Link href="/analytics">
            <div className="glass-card p-8 rounded-lg hover:shadow-lg transition-all duration-200 cursor-pointer group h-full">
              <div className="flex items-center justify-center w-14 h-14 rounded-lg bg-blue-500/20 mb-4 group-hover:bg-blue-500/30 transition-all">
                <BarChart3 className="w-7 h-7 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Analytics</h2>
              <p className="text-muted-foreground">
                Track trends, performance metrics, and comprehensive insights across your network.
              </p>
            </div>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {/* Card 1: Dashboard */}
          <div className="glass-card p-6 rounded-lg">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/20 mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">Dashboard</h2>
            <p className="text-sm text-muted-foreground">
              Get a quick overview of your interactions, follow-ups, and AI insights.
            </p>
          </div>

          {/* Card 2: HCP Directory */}
          <div className="glass-card p-6 rounded-lg">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-accent/20 mb-4">
              <span className="text-2xl">👥</span>
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">HCP Directory</h2>
            <p className="text-sm text-muted-foreground">
              Browse and manage your healthcare professional database with ease.
            </p>
          </div>

          {/* Card 3: AI Assistant */}
          <div className="glass-card p-6 rounded-lg">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-500/20 mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">AI Assistant</h2>
            <p className="text-sm text-muted-foreground">
              Leverage AI-powered insights to enhance your interactions and decisions.
            </p>
          </div>

          {/* Card 4: Interaction Logging */}
          <div className="glass-card p-6 rounded-lg">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-green-500/20 mb-4">
              <span className="text-2xl">📝</span>
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">Log Interaction</h2>
            <p className="text-sm text-muted-foreground">
              Quickly record and track all professional interactions with notes and AI summary.
            </p>
          </div>

          {/* Card 5: Follow-ups */}
          <div className="glass-card p-6 rounded-lg">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-yellow-500/20 mb-4">
              <span className="text-2xl">✅</span>
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">Follow-ups</h2>
            <p className="text-sm text-muted-foreground">
              Stay on top of pending follow-ups and never miss important touchpoints.
            </p>
          </div>

          {/* Card 6: Analytics */}
          <div className="glass-card p-6 rounded-lg">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-purple-500/20 mb-4">
              <span className="text-2xl">📈</span>
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">Analytics</h2>
            <p className="text-sm text-muted-foreground">
              View comprehensive trends and performance metrics for all interactions.
            </p>
          </div>
        </div>

        {/* Info Section */}
        <div className="glass-card p-6 rounded-lg">
          <h2 className="text-xl font-semibold text-foreground mb-4">Layout Features</h2>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">✓</span>
              <span>
                <strong className="text-foreground">Responsive Sidebar:</strong> Collapsible
                navigation with smooth transitions and smart icons for mobile devices.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">✓</span>
              <span>
                <strong className="text-foreground">Global Search:</strong> Cmd+K support for
                quick access to HCPs, interactions, and features.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">✓</span>
              <span>
                <strong className="text-foreground">Notifications:</strong> Real-time alerts with
                badge counts and persistent dropdown menu.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">✓</span>
              <span>
                <strong className="text-foreground">Theme Support:</strong> Smooth light/dark mode
                toggle with system preference detection.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">✓</span>
              <span>
                <strong className="text-foreground">Glassmorphic Design:</strong> Premium SaaS
                styling with backdrop blur and soft shadows.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">✓</span>
              <span>
                <strong className="text-foreground">Fully Typed:</strong> Complete TypeScript
                support with proper interfaces and type safety.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </MainLayout>
  )
}
