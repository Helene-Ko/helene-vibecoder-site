'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { PROJECTS } from '@/lib/constants'

const CATS = ['all', 'saas', 'creator', 'automation']

export default function Portfolio() {
  const [cat, setCat] = useState('all')
  const list = cat === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === cat)
  const scroller = useRef(null)
  const { scrollXProgress } = useScroll({ container: scroller, axis: 'x' })
  const xParallax = useTransform(scrollXProgress, [0, 1], [0, -80])

  return (
    <section id="work" className="scroll-mt-24 px-4 py-20 md:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold md:text-4xl">
          Портфолио <span className="text-accent">параллакс</span>
        </h2>
        <p className="mt-2 max-w-xl text-[var(--muted)]">Горизонтальный скролл, фильтры и глубина через motion.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              data-cursor-hover
              className={`rounded-full border px-4 py-1.5 text-sm capitalize ${
                cat === c ? 'border-accent bg-accent/15 text-accent' : 'border-[var(--border)]'
              }`}
            >
              {c === 'all' ? 'Все' : c}
            </button>
          ))}
        </div>
      </div>

      <motion.div style={{ x: xParallax }} className="mt-10">
        <div
          ref={scroller}
          className="hide-scrollbar flex gap-6 overflow-x-auto px-4 pb-4 md:px-[max(1.5rem,calc(50vw-36rem))]"
        >
          {list.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ delay: i * 0.05 }}
              className="relative w-[min(340px,80vw)] shrink-0 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-xl"
              style={{ transform: `translateY(${i % 2 === 0 ? 0 : 18}px)` }}
              data-cursor-hover
            >
              <div className="relative h-48 w-full bg-gradient-to-br from-accent/20 to-purple-500/10">
                <Image src={p.image} alt={p.title} fill className="object-cover opacity-90" sizes="340px" />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-wider text-accent">{p.category}</p>
                <h3 className="mt-1 text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{p.summary}</p>
                <p className="mt-3 font-mono text-xs text-[var(--muted)]">{p.tech}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
