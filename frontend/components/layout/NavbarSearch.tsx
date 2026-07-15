'use client'

import React, { useState, useEffect } from 'react'
import { Search, Command } from 'lucide-react'

export default function NavbarSearch() {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  // Handle Cmd+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(true)
      }
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[v0] Search query:', searchQuery)
    // Search logic here
  }

  return (
    <>
      {/* Search Input */}
      <form onSubmit={handleSearch} className="flex-1 max-w-sm">
        <div
          className={`
            relative
            rounded-lg
            bg-card border border-glass-border
            shadow-sm
            transition-all duration-200
            focus-within:border-ring focus-within:shadow-md
          `}
        >
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search HCPs, interactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`
              w-full
              px-10 py-2.5
              bg-transparent
              text-sm
              placeholder:text-muted-foreground
              outline-none
            `}
            aria-label="Search healthcare professionals and interactions"
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
            <kbd
              className={`
                hidden sm:flex
                items-center gap-1
                px-2 py-1
                rounded
                bg-muted text-muted-foreground
                text-xs font-medium
                border border-border
              `}
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </kbd>
          </div>
        </div>
      </form>

      {/* Search Modal Placeholder */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="absolute top-20 left-1/2 transform -translate-x-1/2 w-full max-w-md glass-effect rounded-lg shadow-2xl p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-sm text-muted-foreground">
              Global search functionality coming soon...
            </div>
          </div>
        </div>
      )}
    </>
  )
}
