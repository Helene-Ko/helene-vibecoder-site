'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, Download } from 'lucide-react'
import { sendTelegramViaApi } from '@/lib/telegram'
import { SITE } from '@/lib/constants'

function buildICS({ start, end, summary, description }) {
  const fmt = (d) =>
    d.toISOString().replace(/-|:|\.\d{3}/g, '').slice(0, 15) + 'Z'
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Helene Vibe//Booking//RU',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@vibecoder`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description.replace(/\n/g, '\\n')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

export default function BookingCalendar() {
  const [day, setDay] = useState(0)
  const [slot, setSlot] = useState(null)
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')

  const slots = useMemo(
    () => ['10:00', '12:30', '15:00', '18:00'].map((t) => ({ id: t, label: t })),
    []
  )

  const book = async () => {
    if (!slot) return
    setMsg('Бронируем…')
    const base = new Date()
    base.setDate(base.getDate() + day + 1)
    const [h, m] = slot.split(':').map(Number)
    const start = new Date(base)
    start.setHours(h, m, 0, 0)
    const end = new Date(start.getTime() + 45 * 60000)

    const res = await fetch('/api/calendar/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email || SITE.email,
        slot: slot,
        dayOffset: day,
        start: start.toISOString(),
        end: end.toISOString(),
      }),
    })
    const data = await res.json()
    if (data.demo) console.log('[Calendar] Demo booking', data)

    await sendTelegramViaApi('/api/telegram/send-message', {
      type: 'booking',
      name: 'Consultation',
      contact: email || SITE.email,
      message: `Слот ${slot}, день +${day}`,
    })

    const ics = buildICS({
      start,
      end,
      summary: 'Консультация — Helene Semenova',
      description: `Созвон по продукту. ${SITE.telegram}`,
    })
    const blob = new Blob([ics], { type: 'text/calendar' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'helene-consult.ics'
    a.click()
    URL.revokeObjectURL(url)
    setMsg('Готово: .ics скачан, уведомления отправлены (или demo).')
  }

  return (
    <section id="book" className="scroll-mt-24 px-4 py-20 md:px-6">
      <div className="mx-auto max-w-4xl rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8">
        <div className="flex items-center gap-3">
          <CalendarDays className="h-8 w-8 text-accent" />
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Бронирование консультации</h2>
            <p className="text-sm text-[var(--muted)]">
              Слоты демо. С Google Calendar API — заполните GOOGLE_CALENDAR_API_KEY; иначе сервер логирует в консоль.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium">День</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[0, 1, 2, 3].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDay(d)}
                  data-cursor-hover
                  className={`rounded-xl border px-3 py-2 text-sm ${day === d ? 'border-accent bg-accent/15' : 'border-[var(--border)]'}`}
                >
                  +{d + 1} дн.
                </button>
              ))}
            </div>
            <p className="mt-6 text-sm font-medium">Время (UTC+ локально)</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {slots.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlot(s.id)}
                  data-cursor-hover
                  className={`rounded-xl border px-3 py-2 text-sm ${slot === s.id ? 'border-accent bg-accent/15' : 'border-[var(--border)]'}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-end gap-4">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email для подтверждения (заглушка)"
              className="w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm outline-none focus:border-accent"
            />
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={book}
              data-cursor-hover
              className="flex items-center justify-center gap-2 rounded-2xl bg-accent py-4 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              Подтвердить и скачать .ics
            </motion.button>
            {msg && <p className="text-sm text-[var(--muted)]">{msg}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
