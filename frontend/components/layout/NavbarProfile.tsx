'use client'

import React, { useState } from 'react'
import { LogOut, Settings, Moon, Sun, User } from 'lucide-react'
import { useTheme } from '@/lib/hooks/useTheme'
import { UserProfile } from '@/lib/types'

export default function NavbarProfile() {
  const [isOpen, setIsOpen] = useState(false)
  const { isDark, toggleTheme } = useTheme()

  const user: UserProfile = {
    id: '1',
    name: 'Dr. Emily Chen',
    email: 'emily.chen@healthcrm.com',
    role: 'Clinical Director',
    department: 'Cardiology',
    avatar: '👩‍⚕️',
  }

  return (
    <div className="relative">
      {/* Profile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center gap-2
          px-3 py-2
          rounded-lg
          bg-card border border-glass-border
          hover:border-ring
          transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-ring
          text-foreground
        `}
        aria-label="User menu"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span className="text-lg">{user.avatar}</span>
        <div className="hidden sm:flex flex-col items-start">
          <span className="text-sm font-medium text-foreground">{user.name.split(' ')[1]}</span>
          <span className="text-xs text-muted-foreground">{user.role}</span>
        </div>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className={`
            absolute right-0 top-12 mt-2
            w-64
            glass-effect
            rounded-lg
            shadow-xl
            border border-glass-border
            z-50
          `}
        >
          {/* User Info */}
          <div className="px-4 py-4 border-b border-glass-border">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">{user.avatar}</span>
              <div>
                <p className="text-sm font-semibold text-foreground">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">{user.department}</p>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            {/* Profile */}
            <button
              onClick={() => setIsOpen(false)}
              className={`
                w-full px-4 py-2.5
                flex items-center gap-3
                text-sm text-foreground
                hover:bg-card/50
                transition-colors duration-200
                border-none bg-transparent cursor-pointer
              `}
            >
              <User className="w-4 h-4" />
              <span>View Profile</span>
            </button>

            {/* Settings */}
            <button
              onClick={() => setIsOpen(false)}
              className={`
                w-full px-4 py-2.5
                flex items-center gap-3
                text-sm text-foreground
                hover:bg-card/50
                transition-colors duration-200
                border-none bg-transparent cursor-pointer
              `}
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>

            <div className="my-2 h-px bg-glass-border" />

            {/* Theme Toggle */}
            <button
              onClick={() => {
                toggleTheme()
                setIsOpen(false)
              }}
              className={`
                w-full px-4 py-2.5
                flex items-center gap-3
                text-sm text-foreground
                hover:bg-card/50
                transition-colors duration-200
                border-none bg-transparent cursor-pointer
              `}
            >
              {isDark ? (
                <>
                  <Sun className="w-4 h-4" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>

            <div className="my-2 h-px bg-glass-border" />

            {/* Logout */}
            <button
              onClick={() => setIsOpen(false)}
              className={`
                w-full px-4 py-2.5
                flex items-center gap-3
                text-sm text-destructive
                hover:bg-destructive/10
                transition-colors duration-200
                border-none bg-transparent cursor-pointer
              `}
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
