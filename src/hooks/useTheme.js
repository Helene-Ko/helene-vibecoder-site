'use client'

import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'helene-theme'

export function useTheme() {
  const [theme, setThemeState] = useState('dark')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem(STORAGE_KEY)
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    const initial = stored === 'light' || stored === 'dark' ? stored : prefersDark ? 'dark' : 'light'
    applyTheme(initial)
    setThemeState(initial)
  }, [])

  const applyTheme = (t) => {
    const root = document.documentElement
    if (t === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
  }

  const setTheme = useCallback((t) => {
    setThemeState(t)
    localStorage.setItem(STORAGE_KEY, t)
    applyTheme(t)
  }, [])

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      localStorage.setItem(STORAGE_KEY, next)
      applyTheme(next)
      return next
    })
  }, [setTheme])

  return { theme, setTheme, toggle, mounted }
}
