'use client'

import { Moon, Sun } from 'lucide-react'
import { useThemeContext } from '@/components/providers/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggle, mounted } = useThemeContext()
  if (!mounted) {
    return (
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)]" />
    )
  }
  return (
    <button
      type="button"
      onClick={toggle}
      data-cursor-hover
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] text-accent transition hover:border-accent/50 hover:bg-accent/10"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  )
}
