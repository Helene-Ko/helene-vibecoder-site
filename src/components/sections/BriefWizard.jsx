'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { getSupabaseBrowserClient, isSupabaseConfigured } from '@/lib/supabase'
import { sendTelegramViaApi } from '@/lib/telegram'
import { SITE } from '@/lib/constants'
import { jsPDF } from 'jspdf'

const STEPS = [
  {
    title: 'Продукт',
    fields: [
      { key: 'product', label: 'Что строим?', placeholder: 'Лендинг, SaaS, внутренний инструмент…' },
    ],
  },
  {
    title: 'Аудитория',
    fields: [
      { key: 'audience', label: 'Кто пользователь?', placeholder: 'B2B основатели, креаторы…' },
    ],
  },
  {
    title: 'Сроки',
    fields: [
      { key: 'timeline', label: 'Дедлайн / горизонт', placeholder: '2 недели, к конференции…' },
    ],
  },
  {
    title: 'Контакт',
    fields: [
      { key: 'contact', label: 'Telegram / email', placeholder: '@handle или email' },
    ],
  },
]

const PDF_QUESTIONS = [
  { key: 'q1', label: 'Бизнес-цель' },
  { key: 'q2', label: 'Ключевые фичи' },
  { key: 'q3', label: 'Интеграции' },
  { key: 'q4', label: 'Дизайн / референсы' },
  { key: 'q5', label: 'Бюджетный коридор' },
]

export default function BriefWizard() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState({})
  const [pdfExtra, setPdfExtra] = useState({})
  const [status, setStatus] = useState('')

  const progress = ((step + 1) / STEPS.length) * 100
  const field = STEPS[step].fields[0]

  const next = () => {
    if (step < STEPS.length - 1) setStep((s) => s + 1)
  }
  const back = () => step > 0 && setStep((s) => s - 1)

  const finish = async () => {
    setStatus('Отправка…')
    const payload = {
      ...data,
      ...pdfExtra,
      package_hint: typeof window !== 'undefined' ? window.__lastPackage?.name : undefined,
    }
    await sendTelegramViaApi('/api/telegram/send-message', {
      type: 'brief_wizard',
      name: 'Brief',
      contact: data.contact || SITE.email,
      message: JSON.stringify(payload, null, 2),
    })

    const supa = getSupabaseBrowserClient()
    if (supa) {
      const { error } = await supa.from('briefs').insert({
        payload,
        contact: data.contact,
        status: 'new',
      })
      if (error) console.warn('[Supabase briefs]', error.message)
    } else {
      console.log('[Demo] brief saved locally only', payload)
    }

    const doc = new jsPDF()
    doc.setFontSize(14)
    doc.text('Коммерческое предложение / бриф', 14, 18)
    doc.setFontSize(10)
    let y = 30
    Object.entries({ ...data, ...pdfExtra }).forEach(([k, v]) => {
      doc.text(`${k}: ${v}`, 14, y)
      y += 8
    })
    doc.save('helene-brief-quote.pdf')
    setStatus('Готово: PDF скачан, уведомление ушло (или demo в консоль).')
  }

  return (
    <section id="brief" className="scroll-mt-24 px-4 py-20 md:px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold md:text-4xl">
          Бриф-<span className="text-accent">конструктор</span>
        </h2>
        <p className="mt-2 text-[var(--muted)]">
          4 шага в мастере + 5 вопросов для PDF-КП. Данные в Telegram, Supabase и PDF.
        </p>

        <div className="mt-8 h-2 w-full overflow-hidden rounded-full bg-[var(--border)]">
          <motion.div className="h-full bg-accent" animate={{ width: `${progress}%` }} />
        </div>

        <div className="mt-8 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6">
          <p className="text-sm font-medium text-accent">
            Шаг {step + 1} / {STEPS.length}: {STEPS[step].title}
          </p>
          <label className="mt-4 block text-sm">
            {field.label}
            <input
              value={data[field.key] || ''}
              onChange={(e) => setData({ ...data, [field.key]: e.target.value })}
              placeholder={field.placeholder}
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 outline-none focus:border-accent"
            />
          </label>

          {step === STEPS.length - 1 && (
            <div className="mt-8 space-y-3 border-t border-[var(--border)] pt-6">
              <p className="text-sm font-semibold">5 вопросов для КП (PDF)</p>
              {PDF_QUESTIONS.map((q) => (
                <input
                  key={q.key}
                  value={pdfExtra[q.key] || ''}
                  onChange={(e) => setPdfExtra({ ...pdfExtra, [q.key]: e.target.value })}
                  placeholder={q.label}
                  className="w-full rounded-xl border border-[var(--border)] bg-transparent px-3 py-2 text-sm outline-none focus:border-accent"
                />
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={back} disabled={step === 0} className="rounded-xl border px-4 py-2 text-sm disabled:opacity-40" data-cursor-hover>
              Назад
            </button>
            {step < STEPS.length - 1 ? (
              <button type="button" onClick={next} className="rounded-xl bg-accent px-4 py-2 text-sm text-white" data-cursor-hover>
                Далее
              </button>
            ) : (
              <button type="button" onClick={finish} className="rounded-xl bg-accent px-4 py-2 text-sm text-white" data-cursor-hover>
                Отправить + PDF
              </button>
            )}
          </div>
          {!isSupabaseConfigured && (
            <p className="mt-4 text-xs text-amber-600 dark:text-amber-400">Supabase не настроен — запись только в Telegram / консоль.</p>
          )}
          {status && <p className="mt-4 text-sm text-[var(--muted)]">{status}</p>}
        </div>
      </div>
    </section>
  )
}
