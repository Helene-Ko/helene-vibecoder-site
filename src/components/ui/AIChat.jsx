'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Send, X } from 'lucide-react'
import { SITE } from '@/lib/constants'
import { sendTelegramViaApi } from '@/lib/telegram'

const REPLIES = [
  {
    keys: ['цена', 'стоим', 'сколько', 'пакет'],
    text: 'Пакеты: MVP Express от 50 000 ₽, AI Boost 120 000 ₽, Full Power 250 000 ₽. Точная смета — через калькулятор или бриф.',
  },
  {
    keys: ['срок', 'когда', 'mvp'],
    text: 'Средний срок MVP — около 3 недель. Срочность ускоряет, но добавляет к бюджету — см. калькулятор.',
  },
  {
    keys: ['контакт', 'telegram', 'связ'],
    text: `Пишите в Telegram: ${SITE.telegramHandle} или на ${SITE.email}.`,
  },
  {
    keys: ['портфолио', 'проект', 'кейс'],
    text: 'Горизонтальное портфолио ниже по странице — фильтры по категориям. Могу собрать кастомный разбор под вашу нишу.',
  },
]

function replyFor(text) {
  const t = text.toLowerCase()
  for (const r of REPLIES) {
    if (r.keys.some((k) => t.includes(k))) return r.text
  }
  return 'Я вайб-ассистент Хелен: задам уточняющие вопросы и передам заявку. Опишите идею одним сообщением — я отправлю бриф в Telegram.'
}

export default function AIChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Привет! Спроси про цены, сроки, портфолио или оставь заявку.' },
  ])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  const send = async () => {
    const text = input.trim()
    if (!text) return
    setInput('')
    setMessages((m) => [...m, { role: 'user', text }])
    const bot = replyFor(text)
    setTimeout(() => setMessages((m) => [...m, { role: 'bot', text: bot }]), 400)

    setSending(true)
    await sendTelegramViaApi('/api/telegram/send-message', {
      type: 'chat_lead',
      name: 'AI Chat',
      contact: SITE.email,
      message: text,
    })
    setSending(false)
  }

  return (
    <>
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setOpen(true)}
        data-cursor-hover
        className="fixed bottom-40 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--card)] text-accent shadow-lg backdrop-blur md:bottom-48 md:right-6"
        aria-label="Open chat"
      >
        <MessageCircle className="h-7 w-7" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-end justify-end p-4 sm:items-center sm:justify-end sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              role="dialog"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              className="relative flex h-[min(520px,80vh)] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
                <span className="font-semibold">Vibe Assistant</span>
                <button type="button" onClick={() => setOpen(false)} className="rounded-lg p-2 hover:bg-accent/10" data-cursor-hover>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`max-w-[90%] rounded-2xl px-3 py-2 ${
                      msg.role === 'user'
                        ? 'ml-auto bg-accent/25 text-[var(--fg)]'
                        : 'bg-[var(--bg)]/80 text-[var(--muted)]'
                    }`}
                  >
                    {msg.text}
                  </div>
                ))}
                <div ref={endRef} />
              </div>
              <div className="flex gap-2 border-t border-[var(--border)] p-3">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && send()}
                  placeholder="Ваш вопрос или заявка..."
                  className="flex-1 rounded-xl border border-[var(--border)] bg-transparent px-3 py-2 outline-none focus:border-accent"
                />
                <button
                  type="button"
                  onClick={send}
                  disabled={sending}
                  data-cursor-hover
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white disabled:opacity-50"
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
