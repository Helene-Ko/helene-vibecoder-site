import Link from 'next/link'

export default function ProjectDetailPage({ params }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/dashboard" className="text-sm text-accent" data-cursor-hover>
        ← В кабинет
      </Link>
      <h1 className="mt-4 text-2xl font-bold">Проект #{params.id}</h1>
      <p className="mt-2 text-[var(--muted)]">
        Карточка проекта: статус, дедлайны, ссылки на стейджинг и репозиторий (подтягиваются из Supabase при настройке).
      </p>
      <ul className="mt-6 list-inside list-disc space-y-2 text-sm">
        <li>Стейджинг: https://staging.example.com</li>
        <li>Документация API: /docs</li>
        <li>Ответственная: {params.id === 'demo' ? 'Helene' : '—'}</li>
      </ul>
    </div>
  )
}
