'use client'

import { useMemo, useState, useEffect } from 'react'
import Link from 'next/link'
import { AFFILIATE_RATE, SITE } from '@/lib/constants'
import { getSupabaseBrowserClient } from '@/lib/supabase'

export default function AffiliatePage() {
  const [uid, setUid] = useState('guest')
  const supa = useMemo(() => getSupabaseBrowserClient(), [])

  useEffect(() => {
    if (!supa) {
      const d = localStorage.getItem('vibe-demo-session')
      if (d) {
        try {
          setUid(JSON.parse(d).user?.id || 'guest')
        } catch {
          /* ignore */
        }
      }
      return
    }
    supa.auth.getUser().then(({ data }) => {
      if (data.user?.id) setUid(data.user.id)
    })
  }, [supa])

  const link = useMemo(() => {
    const base = typeof window !== 'undefined' ? window.location.origin : SITE.url
    return `${base}/?ref=${uid}`
  }, [uid])

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-6">
      <Link href="/dashboard" className="text-sm text-accent" data-cursor-hover>
        ← Личный кабинет
      </Link>
      <h1 className="mt-6 text-3xl font-bold">Партнёрская программа</h1>
      <p className="mt-3 text-[var(--muted)]">
        Делитесь ссылкой — {Math.round(AFFILIATE_RATE * 100)}% от стоимости завершённого проекта реферала начисляется на ваш баланс
        (учёт в Supabase таблице <code className="text-accent">affiliate_events</code>).
      </p>
      <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
        <p className="text-sm font-medium text-accent">Ваша ссылка</p>
        <code className="mt-2 block break-all rounded-xl bg-[var(--bg)] p-3 text-sm">{link}</code>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Stat label="Клики" value="128" />
          <Stat label="Регистрации" value="14" />
          <Stat label="Выплачено" value="42 000 ₽" />
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-[var(--border)] p-4 text-center">
      <p className="text-2xl font-bold text-accent">{value}</p>
      <p className="text-xs text-[var(--muted)]">{label}</p>
    </div>
  )
}
