'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { VIBE_POSTS } from '@/lib/constants'
import { X } from 'lucide-react'

export default function VibeDiary() {
  const [open, setOpen] = useState(null)

  return (
    <section id="diary" className="scroll-mt-24 px-4 py-20 md:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold md:text-4xl">
          Vibe <span className="text-accent">Diary</span>
        </h2>
        <p className="mt-2 text-[var(--muted)]">Behind the scenes — короткие заметки с полным текстом в модалке.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {VIBE_POSTS.map((post, i) => (
            <motion.button
              key={post.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              onClick={() => setOpen(post)}
              data-cursor-hover
              className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 text-left transition hover:border-accent/40"
            >
              <p className="text-xs uppercase tracking-wider text-accent">Diary</p>
              <h3 className="mt-2 text-lg font-bold">{post.title}</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">{post.excerpt}</p>
              <span className="mt-4 inline-block text-sm text-accent">Читать →</span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[80vh] max-w-lg overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6"
            >
              <div className="flex justify-between gap-4">
                <h3 className="text-xl font-bold">{open.title}</h3>
                <button type="button" onClick={() => setOpen(null)} className="rounded-lg p-2 hover:bg-accent/10" data-cursor-hover>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{open.body}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
