'use client'

import { createContext, useContext } from 'react'
import { useTheme } from '@/hooks/useTheme'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const v = useTheme()
  return <ThemeContext.Provider value={v}>{children}</ThemeContext.Provider>
}

export function useThemeContext() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useThemeContext inside ThemeProvider')
  return ctx
}
