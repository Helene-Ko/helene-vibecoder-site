'use client'

import { motion } from 'framer-motion'
import { PACKAGES } from '@/lib/constants'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { Check } from 'lucide-react'

export default function PricingPackages() {
  const { ref, visible } = useScrollAnimation()

  const select = (pkg) => {
    if (typeof window !== 'undefined') {
      window.__lastPackage = pkg
      window.dispatchEvent(new CustomEvent('vibe:select-package', { detail: pkg }))
      document.getElementById('brief')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="packages" ref={ref} className="scroll-mt-24 bg-[var(--card)]/30 px-4 py-20 md:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          className="text-3xl font-bold md:text-4xl"
        >
          Продуктовые <span className="text-accent">пакеты</span>
        </motion.h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PACKAGES.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08 }}
              className={`relative flex flex-col rounded-3xl border p-6 backdrop-blur ${
                p.highlight
                  ? 'border-accent bg-gradient-to-b from-accent/15 to-transparent shadow-lg shadow-accent/10'
                  : 'border-[var(--border)] bg-[var(--card)]'
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 right-4 rounded-full bg-accent px-3 py-0.5 text-[10px] font-bold uppercase text-white">
                  Popular
                </span>
              )}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">{p.blurb}</p>
              <p className="mt-4 text-3xl font-bold text-accent">
                {p.price.toLocaleString('ru-RU')} {p.currency}
              </p>
              <ul className="mt-6 flex-1 space-y-2 text-sm text-[var(--muted)]">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="h-4 w-4 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => select(p)}
                data-cursor-hover
                className="mt-6 w-full rounded-2xl bg-accent py-3 text-sm font-semibold text-white hover:opacity-90"
              >
                Выбрать пакет
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
