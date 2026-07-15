'use client'

import { useState, useEffect, useCallback } from 'react'

const SIDEBAR_STORAGE_KEY = 'crm-sidebar-state'

interface SidebarStateData {
  isOpen: boolean
  isCollapsed: boolean
}

export function useSidebar() {
  const [isOpen, setIsOpen] = useState(true)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  // Initialize sidebar state from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(SIDEBAR_STORAGE_KEY)
    const initialState: SidebarStateData = stored
      ? JSON.parse(stored)
      : { isOpen: true, isCollapsed: false }

    setIsOpen(initialState.isOpen)
    setIsCollapsed(initialState.isCollapsed)
    setIsHydrated(true)
  }, [])

  // Persist sidebar state
  const persistState = useCallback(
    (open: boolean, collapsed: boolean) => {
      const state: SidebarStateData = { isOpen: open, isCollapsed: collapsed }
      localStorage.setItem(SIDEBAR_STORAGE_KEY, JSON.stringify(state))
    },
    []
  )

  const toggle = useCallback(() => {
    const newOpen = !isOpen
    setIsOpen(newOpen)
    persistState(newOpen, isCollapsed)
  }, [isOpen, isCollapsed, persistState])

  const collapse = useCallback(() => {
    setIsCollapsed(true)
    persistState(isOpen, true)
  }, [isOpen, persistState])

  const expand = useCallback(() => {
    setIsCollapsed(false)
    persistState(isOpen, false)
  }, [isOpen, persistState])

  return {
    isOpen,
    isCollapsed,
    toggle,
    collapse,
    expand,
    isHydrated,
  }
}
