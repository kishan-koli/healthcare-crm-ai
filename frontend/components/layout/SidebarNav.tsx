'use client'

import React from 'react'
import Link from 'next/link'
import { NavItem } from '@/lib/types'

interface SidebarNavProps {
  items: NavItem[]
  isCollapsed: boolean
}

export default function SidebarNav({ items, isCollapsed }: SidebarNavProps) {
  return (
    <>
      {items.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className={`
            nav-item nav-item-hover
            relative group
            rounded-lg
            transition-all duration-200
            ${isCollapsed ? 'justify-center p-2' : ''}
          `}
          title={isCollapsed ? item.label : undefined}
        >
          <span
            className={`
              flex-shrink-0
              ${item.badge ? 'relative' : ''}
            `}
          >
            {item.icon}
            {item.badge && (
              <span
                className={`
                  absolute -top-2 -right-2
                  w-5 h-5 rounded-full
                  bg-accent text-accent-foreground
                  text-xs font-bold
                  flex items-center justify-center
                  animate-pulse
                `}
              >
                {item.badge}
              </span>
            )}
          </span>

          {!isCollapsed && (
            <>
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge && (
                <span
                  className={`
                    ml-2 px-2 py-0.5 rounded
                    bg-accent/20 text-accent
                    text-xs font-semibold
                  `}
                >
                  {item.badge}
                </span>
              )}
            </>
          )}

          {/* Tooltip for collapsed state */}
          {isCollapsed && (
            <div
              className={`
                absolute left-full ml-2
                px-2 py-1 rounded
                bg-card text-card-foreground text-xs font-medium
                whitespace-nowrap
                opacity-0 group-hover:opacity-100
                pointer-events-none
                transition-opacity duration-200
                shadow-lg z-50
              `}
            >
              {item.label}
            </div>
          )}
        </Link>
      ))}
    </>
  )
}
