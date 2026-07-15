'use client'

import React from 'react'
import { Heart } from 'lucide-react'

export default function SidebarBrand() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
        <Heart className="w-5 h-5 text-primary-foreground" />
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-bold text-sidebar-foreground tracking-tight">
          HealthCRM
        </span>
        <span className="text-xs text-sidebar-foreground/60">AI-First</span>
      </div>
    </div>
  )
}
