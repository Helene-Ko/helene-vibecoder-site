'use client'

import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useCountUp } from '@/hooks/useCountUp'

const ITEMS = [
  { label: 'проектов', value: 14, suffix: '+' },
  { label: 'клиентов', value: 8, suffix: '+' },
  { label: 'недель — средний MVP', value: 3, suffix: '' },
  { label: 'вайб-поддержка', value: 24, suffix: '/7' },
]

export default function Counters() {
  const { ref, visible } = useScrollAnimation({ threshold: 0.3 })

  return (
    <section ref={ref} className="border-y border-[var(--border)] bg-[var(--card)]/40 px-4 py-16 md:px-6">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item) => (
          <CounterCard key={item.label} {...item} active={visible} />
        ))}
      </div>
    </section>
  )
}

function CounterCard({ label, value, suffix, active }) {
  const n = useCountUp(value, 1400, active)
  return (
    <div className="rounded-2xl border border-[var(--border)] p-6 text-center backdrop-blur">
      <p className="text-4xl font-bold text-accent md:text-5xl">
        {n}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-[var(--muted)]">{label}</p>
    </div>
  )
}
