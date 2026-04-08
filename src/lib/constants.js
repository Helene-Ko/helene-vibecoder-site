export const SITE = {
  name: 'HELENE SEMENOVA',
  title: 'Vibe Coder',
  tagline: 'Идеи → работающие веб-продукты',
  email: 'helene@vibecoder.com',
  telegram: 'https://t.me/HeleneSemyonova',
  telegramHandle: '@HeleneSemyonova',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
}

export const PACKAGES = [
  {
    id: 'mvp',
    name: 'MVP Express',
    price: 50000,
    currency: '₽',
    blurb: 'Быстрый запуск продукта за 2–3 недели',
    features: [
      'Лендинг + базовый личный кабинет',
      'Интеграции: формы, оплата, аналитика',
      'Деплой и домен',
      '1 раунд правок',
    ],
  },
  {
    id: 'ai',
    name: 'AI Boost',
    price: 120000,
    currency: '₽',
    blurb: 'Продукт с AI-фичами и автоматизацией',
    features: [
      'Всё из MVP Express',
      'AI-ассистент / RAG / автоматизация',
      'Админка и роли',
      '2 раунда правок + приоритет',
    ],
    highlight: true,
  },
  {
    id: 'full',
    name: 'Full Power',
    price: 250000,
    currency: '₽',
    blurb: 'Сложные системы, масштаб, команда на аутсорсе',
    features: [
      'Кастомная архитектура',
      'Микросервисы / высокие нагрузки',
      'Партнёрская программа и аналитика',
      'Поддержка 30 дней',
    ],
  },
]

export const SERVICES = [
  {
    title: 'MVP за недели',
    desc: 'От брифа до деплоя: Next.js, дизайн-система, интеграции.',
  },
  {
    title: 'Вайб-кодинг',
    desc: 'Быстрые итерации, живой продукт, без бюрократии.',
  },
  {
    title: 'Тех-стратегия',
    desc: 'Стек, архитектура, метрики — чтобы масштабироваться спокойно.',
  },
  {
    title: 'Автоматизация клиентов',
    desc: 'Брифы, КП, брони, Telegram — 80% рутины уходит в систему.',
  },
]

export const PROJECTS = [
  {
    id: 'saas-dash',
    title: 'SaaS-дашборд',
    category: 'saas',
    tech: 'Next.js · Supabase · Stripe',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    summary: 'Аналитика, роли, биллинг.',
  },
  {
    id: 'creator-hub',
    title: 'Creator Hub',
    category: 'creator',
    tech: 'R3F · p5 · Motion',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
    summary: 'Иммерсивный лендинг и магазин.',
  },
  {
    id: 'booking-ai',
    title: 'AI Booking',
    category: 'automation',
    tech: 'OpenAI · Calendar API',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
    summary: 'Запись и напоминания в один клик.',
  },
  {
    id: 'affiliate-engine',
    title: 'Affiliate Engine',
    category: 'saas',
    tech: 'Postgres · Edge',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    summary: 'Рефералы, выплаты, отчёты.',
  },
]

export const TESTIMONIALS = [
  {
    id: '1',
    name: 'Анна К.',
    role: 'Founder',
    text: 'Запустили MVP за 18 дней. Всё прозрачно, в Telegram всегда на связи.',
    rating: 5,
    approved: true,
  },
  {
    id: '2',
    name: 'Марк Л.',
    role: 'Product',
    text: 'Калькулятор и бриф сэкономили нам недели переговоров.',
    rating: 5,
    approved: true,
  },
]

export const VIBE_POSTS = [
  {
    id: 'v1',
    title: 'Как я собираю бриф за 10 минут',
    excerpt: 'Шаблоны, вопросы, которые реально меняют смету.',
    body: 'Начинаю с цели и метрики успеха, затем пользовательские сценарии. Только после этого — стек и сроки. Так смета совпадает с реальностью.',
  },
  {
    id: 'v2',
    title: 'Почему вайб-кодинг ≠ «быстро и плохо»',
    excerpt: 'Скорость за счёт инструментов, а не отказа от качества.',
    body: 'Генераторы, дизайн-токены, готовые интеграции и чёткие границы MVP. Качество — в архитектуре и тестах на критическом пути.',
  },
  {
    id: 'v3',
    title: 'Секретный соус: автоматизация после релиза',
    excerpt: 'NPS, PDF-КП, партнёрка — всё в одном контуре.',
    body: 'Клиент получает дашборд, я получаю сигналы о здоровье продукта. Меньше ручных статусов — больше фокуса на продукте.',
  },
]

export const CALC_BASE = {
  landing: 35000,
  webapp: 85000,
  saas: 140000,
}

export const AFFILIATE_RATE = 0.1
