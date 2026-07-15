'use client'

import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useSidebar } from '@/lib/hooks/useSidebar'
import { NavItem } from '@/lib/types'
import SidebarNav from './SidebarNav'
import SidebarBrand from './SidebarBrand'

interface SidebarProps {
  navItems: NavItem[]
}

export default function Sidebar({ navItems }: SidebarProps) {
  const { isCollapsed, collapse, expand } = useSidebar()

  return (
    <aside
      className={`
        glass-effect
        fixed left-0 top-0 h-screen z-40
        flex flex-col
        transition-all duration-300 ease-in-out
        ${isCollapsed ? 'w-20' : 'w-64'}
        border-r border-glass-border
        shadow-xl
      `}
      aria-label="Main navigation"
    >
      {/* Header with brand and toggle */}
      <div className="flex items-center justify-between p-4 border-b border-glass-border">
        {!isCollapsed && <SidebarBrand />}
        <button
          onClick={isCollapsed ? expand : collapse}
          className={`
            p-1.5 rounded-lg
            transition-all duration-200
            hover:bg-sidebar-accent
            text-sidebar-foreground
            focus:outline-none focus:ring-2 focus:ring-sidebar-ring focus:ring-offset-2
            dark:focus:ring-offset-sidebar
          `}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={isCollapsed ? 'Expand' : 'Collapse'}
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Navigation items */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-2">
        <SidebarNav items={navItems} isCollapsed={isCollapsed} />
      </nav>

      {/* Footer placeholder for future features */}
      <div className="p-4 border-t border-glass-border">
        <div
          className={`
            px-3 py-2 rounded-lg
            bg-sidebar-accent text-sidebar-accent-foreground
            text-xs font-medium
            text-center
            transition-all duration-300
            ${isCollapsed ? 'px-2' : ''}
          `}
        >
          {!isCollapsed && <span>AI Assistant Ready</span>}
          {isCollapsed && <span className="text-lg">⚡</span>}
        </div>
      </div>
    </aside>
  )
}
