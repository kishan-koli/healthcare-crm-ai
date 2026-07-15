'use client'

import { useState, useEffect, useCallback } from 'react'
import type { ThemeMode } from '@/lib/types'

const THEME_STORAGE_KEY = 'crm-theme-mode'
const THEME_CLASS = 'dark'

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>('system')
  const [isDark, setIsDark] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  // Initialize theme on mount
  useEffect(() => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode | null
    const initial = stored || 'system'
    
    setThemeState(initial)
    applyTheme(initial)
    setIsHydrated(true)
  }, [])

  // Apply theme to document
  const applyTheme = useCallback((mode: ThemeMode) => {
    const html = document.documentElement
    let shouldBeDark = false

    if (mode === 'dark') {
      shouldBeDark = true
    } else if (mode === 'light') {
      shouldBeDark = false
    } else {
      // system
      shouldBeDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    }

    if (shouldBeDark) {
      html.classList.add(THEME_CLASS)
    } else {
      html.classList.remove(THEME_CLASS)
    }

    setIsDark(shouldBeDark)
  }, [])

  // Handle system preference changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => {
      if (theme === 'system') {
        applyTheme('system')
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [theme, applyTheme])

  const setTheme = useCallback((newTheme: ThemeMode) => {
    setThemeState(newTheme)
    localStorage.setItem(THEME_STORAGE_KEY, newTheme)
    applyTheme(newTheme)
  }, [applyTheme])

  const toggleTheme = useCallback(() => {
    const newTheme: ThemeMode = isDark ? 'light' : 'dark'
    setTheme(newTheme)
  }, [isDark, setTheme])

  return {
    theme,
    isDark,
    setTheme,
    toggleTheme,
    isHydrated,
  }
}
