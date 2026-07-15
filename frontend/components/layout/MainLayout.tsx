'use client'

import React, { useEffect, useState } from 'react'
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  Zap,
  History,
  CheckCircle,
  BarChart3,
  Settings,
} from 'lucide-react'
import { useTheme } from '@/lib/hooks/useTheme'
import { useSidebar } from '@/lib/hooks/useSidebar'
import { NavItem } from '@/lib/types'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

interface MainLayoutProps {
  children: React.ReactNode
}

export default function MainLayout({ children }: MainLayoutProps) {
  const { isHydrated: themeHydrated } = useTheme()
  const { isHydrated: sidebarHydrated, isCollapsed } = useSidebar()
  const [isReady, setIsReady] = useState(false)

  // Wait for hydration before rendering to prevent hydration mismatches
  useEffect(() => {
    setIsReady(themeHydrated && sidebarHydrated)
  }, [themeHydrated, sidebarHydrated])

  const navItems: NavItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard className="w-5 h-5" />,
      href: '/dashboard',
      tooltip: 'View overview and metrics',
    },
    {
      id: 'hcp-directory',
      label: 'HCP Directory',
      icon: <Users className="w-5 h-5" />,
      href: '/directory',
      badge: 2,
      tooltip: 'Healthcare professionals database',
    },
    {
      id: 'interactions',
      label: 'Log Interaction',
      icon: <MessageSquare className="w-5 h-5" />,
      href: '/log-interaction',
      tooltip: 'Record new healthcare interaction',
    },
    {
      id: 'history',
      label: 'Interaction History',
      icon: <History className="w-5 h-5" />,
      href: '/interaction-history',
      tooltip: 'View past interactions and timeline',
    },
    {
      id: 'follow-ups',
      label: 'Follow-ups',
      icon: <CheckCircle className="w-5 h-5" />,
      href: '/follow-ups',
      badge: 5,
      tooltip: 'Manage pending follow-ups',
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: <BarChart3 className="w-5 h-5" />,
      href: '/analytics',
      tooltip: 'View trends and reports',
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: <Settings className="w-5 h-5" />,
      href: '/settings',
      tooltip: 'Manage preferences and integrations',
    },
  ]

  if (!isReady) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <Sidebar navItems={navItems} />

      {/* Main Content Area */}
      <div
        className={`
          flex-1 flex flex-col
          transition-all duration-300
          ${isCollapsed ? 'ml-20' : 'ml-64'}
        `}
      >
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main
          className={`
            flex-1
            overflow-auto
            mt-16
            p-6
            transition-all duration-300
          `}
        >
          {children}
        </main>
      </div>
    </div>
  )
}
