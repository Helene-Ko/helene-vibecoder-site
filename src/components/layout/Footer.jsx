import Link from 'next/link'
import { SITE } from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)]/50 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 md:flex-row md:justify-between md:px-6">
        <div>
          <p className="font-mono text-lg font-bold text-accent">{SITE.name}</p>
          <p className="mt-1 max-w-sm text-sm text-[var(--muted)]">{SITE.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm">
          <div className="space-y-2">
            <p className="font-semibold text-[var(--fg)]">Связь</p>
            <a href={`mailto:${SITE.email}`} className="block text-[var(--muted)] hover:text-accent" data-cursor-hover>
              {SITE.email}
            </a>
            <a href={SITE.telegram} className="block text-[var(--muted)] hover:text-accent" data-cursor-hover>
              {SITE.telegramHandle}
            </a>
          </div>
          <div className="space-y-2">
            <p className="font-semibold text-[var(--fg)]">Разделы</p>
            <Link href="/dashboard" className="block text-[var(--muted)] hover:text-accent" data-cursor-hover>
              Личный кабинет
            </Link>
            <Link href="/affiliate" className="block text-[var(--muted)] hover:text-accent" data-cursor-hover>
              Партнёрская программа
            </Link>
            <Link href="/docs" className="block text-[var(--muted)] hover:text-accent" data-cursor-hover>
              Документация API
            </Link>
          </div>
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-[var(--muted)]">© {new Date().getFullYear()} {SITE.name}. Vibe coding.</p>
    </footer>
  )
}
