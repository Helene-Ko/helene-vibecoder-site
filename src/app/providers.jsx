'use client'

import { ThemeProvider } from '@/components/providers/ThemeContext'

export function Providers({ children }) {
  return <ThemeProvider>{children}</ThemeProvider>
}
