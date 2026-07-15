'use client'

import React, { useState } from 'react'
import { useSidebar } from '@/lib/hooks/useSidebar'
import NavbarSearch from './NavbarSearch'
import NavbarNotifications from './NavbarNotifications'
import NavbarProfile from './NavbarProfile'

export default function Navbar() {
  const { isCollapsed } = useSidebar()

  return (
    <header
      className={`
        glass-effect
        fixed top-0 right-0 h-16 z-30
        flex items-center justify-between
        px-6 gap-4
        border-b border-glass-border
        shadow-lg
        transition-all duration-300
        ${isCollapsed ? 'left-20' : 'left-64'}
      `}
      role="banner"
    >
      {/* Left: Search */}
      <NavbarSearch />

      {/* Right: Actions */}
      <div className="flex items-center gap-2 ml-auto">
        <NavbarNotifications />
        <div className="w-px h-6 bg-border" />
        <NavbarProfile />
      </div>
    </header>
  )
}
