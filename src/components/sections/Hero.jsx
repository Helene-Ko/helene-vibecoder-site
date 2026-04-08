'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Avatar from '@/components/3d/Avatar'
import { SITE } from '@/lib/constants'

const LINES = [
  { cmd: 'helene.status', out: 'available · shipping MVPs · timezone: flexible' },
  { cmd: 'helene.skills', out: 'Next.js · Supabase · R3F · AI integrations · product' },
  { cmd: 'helene.mission', out: 'Turn founder ideas into live web products — fast & structured.' },
]

export default function Hero() {
  const [idx, setIdx] = useState(0)
  const [text, setText] = useState('')
  const [phase, setPhase] = useState('type')

  useEffect(() => {
    const line = LINES[idx]
    if (!line) return
    let i = 0
    setText('')
    setPhase('type')
    const typeId = setInterval(() => {
      i += 1
      setText(line.cmd.slice(0, i))
      if (i >= line.cmd.length) {
        clearInterval(typeId)
        setPhase('out')
        setTimeout(() => setPhase('showOut'), 350)
      }
    }, 55)
    return () => clearInterval(typeId)
  }, [idx])

  useEffect(() => {
    if (phase !== 'showOut') return
    const t = setTimeout(() => {
      setIdx((v) => (v + 1) % LINES.length)
    }, 2200)
    return () => clearTimeout(t)
  }, [phase])

  const output = phase === 'showOut' || phase === 'out' ? LINES[idx]?.out : ''

  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-10 md:px-6 md:pb-24 md:pt-16">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-25 dark:opacity-20"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&q=80"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg)] via-[var(--bg)]/85 to-[var(--bg)]" />

      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent"
          >
            Vibe Coder · Product Studio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl"
          >
            Идеи предпринимателей →{' '}
            <span className="bg-gradient-to-r from-accent to-purple-400 bg-clip-text text-transparent">живые продукты</span>
          </motion.h1>
          <p className="mt-4 max-w-xl text-lg text-[var(--muted)]">
            {SITE.name}: быстрый вайб-кодинг для стартапов и креаторов — брифы, сметы, брони и сопровождение в одном контуре.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#brief"
              className="rounded-2xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:opacity-90"
              data-cursor-hover
            >
              Заполнить бриф
            </a>
            <a
              href={SITE.telegram}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-[var(--border)] px-6 py-3 text-sm font-medium transition hover:border-accent/50 hover:bg-accent/5"
              data-cursor-hover
            >
              Написать в Telegram
            </a>
          </div>

          <div className="mt-10 rounded-2xl border border-[var(--border)] bg-black/80 p-4 font-mono text-sm text-green-400 shadow-inner dark:bg-black/60">
            <div className="flex gap-2 text-[10px] text-zinc-500">
              <span>●</span>
              <span>●</span>
              <span>●</span>
              <span className="ml-auto">vibe-terminal</span>
            </div>
            <p className="mt-3 text-zinc-300">
              <span className="text-accent">$</span> {text}
              <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-accent align-middle" />
            </p>
            {output && (
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                → {output}
              </p>
            )}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
          className="relative flex justify-center"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-accent/30 via-transparent to-purple-500/20 blur-2xl" />
          <Avatar avatarType="crystal" />
        </motion.div>
      </div>
    </section>
  )
}
