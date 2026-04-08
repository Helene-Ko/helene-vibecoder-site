import Link from 'next/link'
import SwaggerClient from '@/components/docs/SwaggerClient'

export const metadata = {
  title: 'API Docs — Helene Vibe',
}

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:px-6">
      <Link href="/" className="text-sm text-accent" data-cursor-hover>
        ← На главную
      </Link>
      <h1 className="mt-4 text-3xl font-bold">Технический портал</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">
        Интерактивная документация (Swagger UI). Postman: скачайте{' '}
        <a href="/postman_collection.json" className="text-accent underline" data-cursor-hover>
          postman_collection.json
        </a>
        . Статус сервисов: без ключей работает демо-режим с логами на сервере.
      </p>
      <div className="swagger-wrap mt-8 min-h-[480px] rounded-2xl border border-[var(--border)] bg-[var(--card)] p-2">
        <SwaggerClient />
      </div>
    </div>
  )
}
