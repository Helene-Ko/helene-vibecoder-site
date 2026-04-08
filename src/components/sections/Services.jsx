'use client'

import { motion } from 'framer-motion'
import { SERVICES } from '@/lib/constants'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function Services() {
  const { ref, visible } = useScrollAnimation()

  return (
    <section id="services" ref={ref} className="scroll-mt-24 px-4 py-20 md:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          className="text-3xl font-bold md:text-4xl"
        >
          Мои <span className="text-accent">услуги</span>
        </motion.h2>
        <p className="mt-2 max-w-2xl text-[var(--muted)]">
          От первого созвона до продакшена — прозрачные этапы, автоматизированные брифы и пост-релизная автоматизация.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 backdrop-blur transition hover:border-accent/40"
              data-cursor-hover
            >
              <h3 className="text-lg font-semibold text-accent">{s.title}</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">{s.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
