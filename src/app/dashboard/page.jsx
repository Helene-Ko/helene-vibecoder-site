'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { jsPDF } from 'jspdf'
import { getSupabaseBrowserClient, isSupabaseConfigured } from '@/lib/supabase'
import { SITE, AFFILIATE_RATE } from '@/lib/constants'
import { sendTelegramViaApi } from '@/lib/telegram'

const demoAnalytics = [
  { name: 'Пн', visits: 120, conv: 12 },
  { name: 'Вт', visits: 180, conv: 22 },
  { name: 'Ср', visits: 150, conv: 18 },
  { name: 'Чт', visits: 210, conv: 28 },
  { name: 'Пт', visits: 260, conv: 35 },
  { name: 'Сб', visits: 190, conv: 20 },
  { name: 'Вс', visits: 140, conv: 15 },
]

export default function DashboardPage() {
  const [session, setSession] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [tab, setTab] = useState('overview')
  const [chat, setChat] = useState([{ role: 'system', text: 'Чат проекта: пишите статусы и вопросы.' }])
  const [chatInput, setChatInput] = useState('')
  const [files, setFiles] = useState([])
  const [checklist, setChecklist] = useState([
    { id: 1, label: 'Бриф утверждён', done: true },
    { id: 2, label: 'Дизайн-система', done: true },
    { id: 3, label: 'MVP на стейдже', done: false },
    { id: 4, label: 'Приёмка', done: false },
  ])
  const [notifyEmail, setNotifyEmail] = useState(true)
  const [notifyTg, setNotifyTg] = useState(true)

  const supa = useMemo(() => getSupabaseBrowserClient(), [])

  useEffect(() => {
    if (!supa) {
      const demo = localStorage.getItem('vibe-demo-session')
      if (demo) setSession(JSON.parse(demo))
      return
    }
    supa.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: sub } = supa.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [supa])

  const signIn = async (e) => {
    e.preventDefault()
    if (!supa) {
      const fake = { user: { id: 'demo', email: email || 'demo@vibecoder.com' } }
      localStorage.setItem('vibe-demo-session', JSON.stringify(fake))
      setSession(fake)
      return
    }
    await supa.auth.signInWithPassword({ email, password })
  }

  const signUp = async (e) => {
    e.preventDefault()
    if (!supa) return
    await supa.auth.signUp({ email, password })
  }

  const signOut = async () => {
    localStorage.removeItem('vibe-demo-session')
    if (supa) await supa.auth.signOut()
    setSession(null)
  }

  const referral = useMemo(() => {
    const id = session?.user?.id || 'guest'
    const base = typeof window !== 'undefined' ? window.location.origin : SITE.url
    return `${base}/?ref=${id}`
  }, [session])

  const sendChat = async () => {
    const t = chatInput.trim()
    if (!t) return
    setChatInput('')
    setChat((c) => [...c, { role: 'client', text: t }])
    await sendTelegramViaApi('/api/telegram/send-message', {
      type: 'dashboard_chat',
      name: session?.user?.email || 'client',
      contact: session?.user?.email,
      message: t,
    })
    if (supa) {
      await supa.from('project_messages').insert({ body: t, user_id: session?.user?.id })
    }
  }

  const exportAnalyticsPdf = () => {
    const doc = new jsPDF()
    doc.text('Аналитика (дашборд клиента)', 14, 16)
    let y = 28
    demoAnalytics.forEach((row) => {
      doc.text(`${row.name}: visits ${row.visits}, conv ${row.conv}`, 14, y)
      y += 8
    })
    doc.save('analytics-export.pdf')
  }

  const submitNps = async () => {
    await fetch('/api/telegram/nps-survey', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        projectId: 'demo-project',
        score: 10,
        comment: 'Авто-NPS из кабинета',
        contact: session?.user?.email,
      }),
    })
  }

  if (!session) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
        <h1 className="text-2xl font-bold">Личный кабинет</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          {isSupabaseConfigured
            ? 'Вход через Supabase Auth (email + пароль).'
            : 'Демо-режим: введите email и нажмите «Войти».'}
        </p>
        <form onSubmit={signIn} className="mt-6 space-y-3">
          <input
            className="w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {isSupabaseConfigured && (
            <input
              type="password"
              className="w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm"
              placeholder="Пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          )}
          <button type="submit" className="w-full rounded-xl bg-accent py-3 text-sm font-semibold text-white" data-cursor-hover>
            Войти
          </button>
          {isSupabaseConfigured && (
            <button type="button" onClick={signUp} className="w-full text-sm text-accent" data-cursor-hover>
              Регистрация
            </button>
          )}
        </form>
      </div>
    )
  }

  const tabs = [
    { id: 'overview', label: 'Обзор' },
    { id: 'project', label: 'Проект' },
    { id: 'chat', label: 'Чат' },
    { id: 'files', label: 'Файлы' },
    { id: 'checklist', label: 'Чек-лист' },
    { id: 'payments', label: 'Платежи' },
    { id: 'analytics', label: 'Аналитика' },
    { id: 'affiliate', label: 'Партнёрка' },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Кабинет клиента</h1>
          <p className="text-sm text-[var(--muted)]">{session.user?.email}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/affiliate" className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm" data-cursor-hover>
            /affiliate
          </Link>
          <button type="button" onClick={signOut} className="rounded-xl bg-[var(--card)] px-4 py-2 text-sm" data-cursor-hover>
            Выйти
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 border-b border-[var(--border)] pb-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            data-cursor-hover
            className={`rounded-lg px-3 py-1.5 text-sm ${tab === t.id ? 'bg-accent/20 text-accent' : 'text-[var(--muted)]'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === 'overview' && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
              <h2 className="font-semibold">Статус проекта</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">В разработке — MVP стейджинг. Следующий шаг: приёмка UI.</p>
              <Link href="/dashboard/projects/demo" className="mt-4 inline-block text-sm text-accent" data-cursor-hover>
                Открыть карточку →
              </Link>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
              <h2 className="font-semibold">NPS после релиза</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">Отправит оценку в Telegram и (при Supabase) в таблицу.</p>
              <button type="button" onClick={submitNps} className="mt-4 rounded-xl bg-accent px-4 py-2 text-sm text-white" data-cursor-hover>
                Отправить тест NPS
              </button>
            </div>
          </div>
        )}

        {tab === 'project' && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <p className="text-sm text-[var(--muted)]">
              Трекинг этапов и SLA. Данные из Supabase таблицы <code className="text-accent">projects</code> при настройке.
            </p>
          </div>
        )}

        {tab === 'chat' && (
          <div className="flex h-[420px] flex-col rounded-2xl border border-[var(--border)] bg-[var(--card)]">
            <div className="flex-1 space-y-2 overflow-y-auto p-4 text-sm">
              {chat.map((m, i) => (
                <div key={i} className={m.role === 'client' ? 'text-right text-accent' : 'text-[var(--muted)]'}>
                  {m.text}
                </div>
              ))}
            </div>
            <div className="flex gap-2 border-t border-[var(--border)] p-3">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendChat()}
                className="flex-1 rounded-xl border border-[var(--border)] bg-transparent px-3 py-2 text-sm"
                placeholder="Сообщение…"
              />
              <button type="button" onClick={sendChat} className="rounded-xl bg-accent px-4 py-2 text-sm text-white" data-cursor-hover>
                Send
              </button>
            </div>
          </div>
        )}

        {tab === 'files' && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <input
              type="file"
              multiple
              onChange={(e) => setFiles([...files, ...Array.from(e.target.files || [])])}
              className="text-sm"
            />
            <ul className="mt-4 list-inside list-disc text-sm text-[var(--muted)]">
              {files.map((f, i) => (
                <li key={i}>{f.name}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[var(--muted)]">При Supabase — загрузка в Storage bucket `client-files`.</p>
          </div>
        )}

        {tab === 'checklist' && (
          <ul className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            {checklist.map((item) => (
              <li key={item.id} className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() =>
                    setChecklist((c) => c.map((x) => (x.id === item.id ? { ...x, done: !x.done } : x)))
                  }
                  className="accent-accent"
                />
                {item.label}
              </li>
            ))}
          </ul>
        )}

        {tab === 'payments' && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 text-sm">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[var(--muted)]">
                  <th className="py-2">Дата</th>
                  <th>Сумма</th>
                  <th>Статус</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-2">2025-03-01</td>
                  <td>50 000 ₽</td>
                  <td>Оплачено</td>
                </tr>
                <tr>
                  <td className="py-2">2025-03-15</td>
                  <td>70 000 ₽</td>
                  <td>В ожидании</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-4 text-xs text-[var(--muted)]">Синхронизация со Stripe/счетами через Supabase.</p>
          </div>
        )}

        {tab === 'analytics' && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-semibold">Посещаемость и конверсии</h2>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={exportAnalyticsPdf}
                  className="rounded-xl border border-[var(--border)] px-3 py-2 text-xs"
                  data-cursor-hover
                >
                  Экспорт PDF
                </button>
                <button
                  type="button"
                  onClick={() => console.log('[Excel export] demo — подключите Sheets API')}
                  className="rounded-xl border border-[var(--border)] px-3 py-2 text-xs"
                  data-cursor-hover
                >
                  Excel (demo)
                </button>
              </div>
            </div>
            <div className="mt-6 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={demoAnalytics}>
                  <defs>
                    <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#c084fc" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#c084fc" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(192,132,252,0.2)" />
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip />
                  <Area type="monotone" dataKey="visits" stroke="#c084fc" fillOpacity={1} fill="url(#colorVisits)" />
                  <Area type="monotone" dataKey="conv" stroke="#a855f7" fillOpacity={0} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 flex flex-wrap gap-6 text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={notifyEmail} onChange={(e) => setNotifyEmail(e.target.checked)} className="accent-accent" />
                Email-уведомления
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={notifyTg} onChange={(e) => setNotifyTg(e.target.checked)} className="accent-accent" />
                Telegram-уведомления
              </label>
            </div>
          </div>
        )}

        {tab === 'affiliate' && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <h2 className="font-semibold">Реферальная ссылка</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              {Math.round(AFFILIATE_RATE * 100)}% после завершения проекта реферала.
            </p>
            <code className="mt-4 block break-all rounded-xl bg-[var(--bg)] p-3 text-xs">{referral}</code>
            <p className="mt-4 text-sm text-[var(--muted)]">Клики: 128 · Конверсии: 6 · Начислено: 42 000 ₽ (демо)</p>
          </div>
        )}
      </div>
    </div>
  )
}
