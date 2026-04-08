'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TESTIMONIALS } from '@/lib/constants'
import { getSupabaseBrowserClient, isSupabaseConfigured } from '@/lib/supabase'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const [rows, setRows] = useState(TESTIMONIALS.filter((t) => t.approved))

  useEffect(() => {
    const supa = getSupabaseBrowserClient()
    if (!supa) return
    ;(async () => {
      const { data, error } = await supa.from('testimonials').select('*').eq('approved', true)
      if (!error && data?.length) {
        setRows(
          data.map((r) => ({
            id: r.id,
            name: r.name,
            role: r.role,
            text: r.body,
            rating: r.rating,
            approved: true,
          }))
        )
      }
    })()
  }, [])

  return (
    <section id="testimonials" className="scroll-mt-24 bg-[var(--card)]/25 px-4 py-20 md:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold md:text-4xl">
          Отзывы <span className="text-accent">клиентов</span>
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Модерация в Supabase. NPS и сбор — через Telegram API (см. /api/telegram/nps-survey).
          {!isSupabaseConfigured && ' Сейчас демо-данные из constants.'}
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {rows.map((t, i) => (
            <motion.blockquote
              key={t.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6"
            >
              <div className="flex gap-1 text-accent">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-3 text-[var(--fg)]">&ldquo;{t.text}&rdquo;</p>
              <footer className="mt-4 text-sm text-[var(--muted)]">
                — {t.name}, {t.role}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
