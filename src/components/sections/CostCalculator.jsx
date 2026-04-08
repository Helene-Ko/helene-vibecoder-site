'use client'

import { useMemo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CALC_BASE, SITE } from '@/lib/constants'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { sendTelegramViaApi } from '@/lib/telegram'

const TYPES = [
  { id: 'landing', label: 'Лендинг / маркетинг' },
  { id: 'webapp', label: 'Веб-приложение' },
  { id: 'saas', label: 'SaaS / сложная система' },
]

export default function CostCalculator() {
  const { ref, visible } = useScrollAnimation()
  const [type, setType] = useState('webapp')
  const [complexity, setComplexity] = useState(2)
  const [rush, setRush] = useState(1)
  const [ai, setAi] = useState(false)
  const [design, setDesign] = useState(true)
  const [email, setEmail] = useState('')

  const total = useMemo(() => {
    let base = CALC_BASE[type] || CALC_BASE.webapp
    base *= 0.75 + complexity * 0.25
    base *= rush
    if (ai) base += 45000
    if (design) base += 25000
    return Math.round(base / 1000) * 1000
  }, [type, complexity, rush, ai, design])

  useEffect(() => {
    const onPkg = (e) => {
      const p = e.detail
      if (p?.price) {
        setType(p.id === 'mvp' ? 'landing' : p.id === 'ai' ? 'webapp' : 'saas')
        setComplexity(p.id === 'full' ? 3 : 2)
      }
    }
    window.addEventListener('vibe:select-package', onPkg)
    return () => window.removeEventListener('vibe:select-package', onPkg)
  }, [])

  const submit = async () => {
    await sendTelegramViaApi('/api/telegram/send-message', {
      type: 'calc_lead',
      name: 'Calculator',
      contact: email || SITE.email,
      message: `Смета: ${total} ₽ | тип ${type} | сложность ${complexity} | срочность ${rush} | AI ${ai} | дизайн ${design}`,
    })
    const res = await fetch('/api/pdf/generate-quote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client: email || 'Demo client',
        lines: [
          { label: 'Тип проекта', amount: CALC_BASE[type] },
          {
            label: 'Множитель сложности',
            amount: Math.round(CALC_BASE[type] * (0.75 + complexity * 0.25) - CALC_BASE[type]),
          },
          { label: 'Срочность', amount: Math.round(total * 0.15 * (rush - 1)) },
          { label: 'AI модуль', amount: ai ? 45000 : 0 },
          { label: 'Дизайн-система', amount: design ? 25000 : 0 },
        ],
        total,
      }),
    })
    const ct = res.headers.get('content-type') || ''
    if (ct.includes('application/pdf')) {
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'helene-quote.pdf'
      a.click()
      URL.revokeObjectURL(url)
    } else {
      const data = await res.json().catch(() => ({}))
      console.log('[PDF]', data)
    }
  }

  return (
    <section id="calc" ref={ref} className="scroll-mt-24 px-4 py-20 md:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -12 }} animate={visible ? { opacity: 1, x: 0 } : {}}>
          <h2 className="text-3xl font-bold md:text-4xl">
            Калькулятор <span className="text-accent">стоимости</span>
          </h2>
          <p className="mt-2 text-[var(--muted)]">
            Оценка в реальном времени. Итог можно отправить в Telegram и сгенерировать PDF-КП.
          </p>
          <div className="mt-8 space-y-6">
            <div>
              <p className="text-sm font-medium">Тип проекта</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {TYPES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setType(t.id)}
                    data-cursor-hover
                    className={`rounded-xl border px-3 py-2 text-sm ${
                      type === t.id ? 'border-accent bg-accent/15 text-accent' : 'border-[var(--border)]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium">Сложность (1–3)</p>
              <input
                type="range"
                min={1}
                max={3}
                value={complexity}
                onChange={(e) => setComplexity(Number(e.target.value))}
                className="mt-2 w-full accent-accent"
              />
            </div>
            <div>
              <p className="text-sm font-medium">Срочность</p>
              <div className="mt-2 flex gap-2">
                {[
                  { id: 1, label: 'Норма' },
                  { id: 1.15, label: 'Ускоренно' },
                  { id: 1.35, label: 'Срочно' },
                ].map((r) => (
                  <button
                    key={r.label}
                    type="button"
                    onClick={() => setRush(r.id)}
                    data-cursor-hover
                    className={`rounded-xl border px-3 py-2 text-sm ${
                      rush === r.id ? 'border-accent bg-accent/15' : 'border-[var(--border)]'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={ai} onChange={(e) => setAi(e.target.checked)} className="accent-accent" />
              AI / автоматизация (+45 000 ₽)
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={design} onChange={(e) => setDesign(e.target.checked)} className="accent-accent" />
              UI/UX дизайн-система (+25 000 ₽)
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email для КП (заглушка)"
              className="w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm outline-none focus:border-accent"
            />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={visible ? { opacity: 1, x: 0 } : {}}
          className="flex flex-col justify-center rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/10 to-transparent p-8"
        >
          <p className="text-sm text-[var(--muted)]">Ориентировочный бюджет</p>
          <p className="mt-2 text-5xl font-bold text-accent">{total.toLocaleString('ru-RU')} ₽</p>
          <p className="mt-4 text-sm text-[var(--muted)]">
            Финальная смета после брифа. PDF-КП формируется на сервере (демо без ключей — см. консоль).
          </p>
          <button
            type="button"
            onClick={submit}
            data-cursor-hover
            className="mt-8 rounded-2xl bg-accent py-4 text-sm font-semibold text-white hover:opacity-90"
          >
            Отправить заявку + сгенерировать КП
          </button>
        </motion.div>
      </div>
    </section>
  )
}
