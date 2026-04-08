'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import ThemeToggle from '@/components/ui/ThemeToggle'
import { SITE } from '@/lib/constants'

const links = [
  { href: '#services', label: 'Услуги' },
  { href: '#packages', label: 'Пакеты' },
  { href: '#calc', label: 'Смета' },
  { href: '#work', label: 'Портфолио' },
  { href: '#brief', label: 'Бриф' },
  { href: '#book', label: 'Бронь' },
  { href: '/dashboard', label: 'Кабинет' },
  { href: '/docs', label: 'API' },
  { href: '/affiliate', label: 'Партнёрам' },
]

export default function Header() {
  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="font-mono text-sm font-bold tracking-tight text-accent md:text-base" data-cursor-hover>
          {SITE.name}
          <span className="block text-[10px] font-normal text-[var(--muted)] md:text-xs">{SITE.title}</span>
        </Link>
        <nav className="hidden flex-wrap items-center justify-end gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-2 py-1.5 text-xs text-[var(--muted)] transition hover:bg-accent/10 hover:text-[var(--fg)]"
              data-cursor-hover
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href={SITE.telegram}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-xl bg-accent px-3 py-2 text-xs font-medium text-white shadow hover:opacity-90 sm:inline-block"
            data-cursor-hover
          >
            Telegram
          </Link>
        </div>
      </div>
    </motion.header>
  )
}
