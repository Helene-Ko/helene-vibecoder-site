# HELENE SEMENOVA — Vibe Coder Portfolio

Современный лендинг-портфолио на **Next.js (App Router)**, **React**, **Tailwind CSS**, **Framer Motion**, **React Three Fiber**, **p5.js**, **Supabase**, интеграции с **Telegram**, **Google Calendar** (заготовка), **jsPDF**.

## Запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Переменные окружения

Скопируйте `.env.local.example` в `.env.local` и заполните значения. Без ключей интеграции работают в **демо-режиме** (логи в консоли сервера / клиента).

## Замена 3D-аватара

В `src/components/sections/Hero.jsx` передайте пропсы в `<Avatar />`:

- **Кристалл (по умолчанию):** `avatarType="crystal"`.
- **Фото:** положите файл в `public/images/helene-portrait.jpg`, укажите `avatarType="photo"` (при необходимости `photoPath="/images/helene-portrait.jpg"`).
- **GLB-модель:** положите `public/models/avatar.glb`, укажите `avatarType="model"` (при необходимости `modelPath="/models/avatar.glb"`).

Базовый компонент: `src/components/3d/Avatar.jsx`.

## Видео-фон Hero

Положите `MP4` в `public/videos/hero-bg.mp4` — тег `<video>` уже подключён в `Hero.jsx`.

## Музыка

Положите трек в `public/audio/vibe-track.mp3` — плеер в `AudioPlayer.jsx` воспроизводит по клику.

## Telegram-бот

1. Создайте бота у [@BotFather](https://t.me/BotFather), получите токен.
2. Узнайте `chat_id` (например, через `https://api.telegram.org/bot<TOKEN>/getUpdates` после сообщения боту).
3. Пропишите `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` в `.env.local`.

## Supabase

1. Создайте проект в [Supabase](https://supabase.com).
2. Выполните SQL из `supabase-schema.sql` в SQL Editor.
3. Скопируйте **Project URL** и **anon key** в `NEXT_PUBLIC_SUPABASE_URL` и `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## Портфолио

Отредактируйте массив `PROJECTS` в `src/lib/constants.js`. Для локальных скриншотов добавьте файлы в `public/images/` и укажите путь `/images/....`. Для внешних URL настройте `remotePatterns` в `next.config.js`.

## Деплой на Vercel

1. Запушьте репозиторий на GitHub.
2. Импортируйте проект в [Vercel](https://vercel.com).
3. Добавьте те же переменные окружения, что в `.env.local`.

## Структура маршрутов

| Путь | Описание |
|------|-----------|
| `/` | Главная (все секции) |
| `/dashboard` | Личный кабинет (Auth + демо) |
| `/dashboard/projects/[id]` | Карточка проекта |
| `/affiliate` | Партнёрская программа |
| `/docs` | Swagger / API |

## API (Route Handlers)

- `POST /api/telegram/send-message`
- `POST /api/telegram/nps-survey`
- `POST /api/calendar/book`
- `POST /api/pdf/generate-quote` — ответ `application/pdf`

Postman-коллекция: `public/postman_collection.json`.

## Плейсхолдеры в `public/`

Добавьте при необходимости:

- `public/images/placeholder-portrait.jpg` / `helene-portrait.jpg`
- `public/models/placeholder-model.glb`
- `public/videos/hero-bg.mp4`
- `public/audio/vibe-track.mp3`
- `public/favicon.ico` (или используйте встроенную SVG-иконку в `layout.jsx`)
