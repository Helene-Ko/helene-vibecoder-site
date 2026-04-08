'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { SITE } from '@/lib/constants'

export default function About() {
  const { ref, visible } = useScrollAnimation()

  return (
    <section id="about" ref={ref} className="scroll-mt-24 px-4 py-20 md:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
        <motion.div initial={{ opacity: 0, x: -10 }} animate={visible ? { opacity: 1, x: 0 } : {}}>
          <h2 className="text-3xl font-bold md:text-4xl">
            Обо <span className="text-accent">мне</span>
          </h2>
          <p className="mt-4 text-[var(--muted)]">
            {SITE.name} — вайб-кодер и продуктовый тех-спарринг-партнёр. Соединяю скорость no-code мышления с инженерной
            дисциплиной: Next.js, дизайн-системы, Supabase, AI и автоматизация клиентского пути.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-[var(--fg)]">
            <li>— Прозрачные этапы и цифры в дашборде клиента</li>
            <li>— Автоматические брифы, КП и NPS после релиза</li>
            <li>— Партнёрская программа для ваших рекомендаций</li>
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={visible ? { opacity: 1, scale: 1 } : {}}
          className="rounded-3xl border border-[var(--border)] bg-gradient-to-br from-accent/15 to-purple-500/5 p-8 font-mono text-sm leading-relaxed text-[var(--muted)]"
        >
          <pre className="whitespace-pre-wrap text-accent/90">{`{
  "role": "vibe_coder",
  "focus": ["mvp", "automation", "creative_tech"],
  "contact": "${SITE.telegramHandle}"
}`}</pre>
        </motion.div>
      </div>
    </section>
  )
}
