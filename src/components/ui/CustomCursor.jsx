'use client'

import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [hover, setHover] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [trail, setTrail] = useState([])

  const move = useCallback((e) => {
    setPos({ x: e.clientX, y: e.clientY })
    setTrail((prev) => {
      const next = [...prev, { x: e.clientX, y: e.clientY, id: `${e.timeStamp}` }]
      return next.slice(-14)
    })
  }, [])

  useEffect(() => {
    const coarse =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(pointer: coarse)').matches
    if (coarse) return
    setEnabled(true)
    document.documentElement.classList.add('no-cursor')

    const onOver = (e) => {
      const t = e.target
      if (t.closest('a, button, [role="button"], input, textarea, select, [data-cursor-hover]')) {
        setHover(true)
      } else setHover(false)
    }

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', onOver)

    return () => {
      document.documentElement.classList.remove('no-cursor')
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', onOver)
    }
  }, [move])

  if (!enabled) return null

  return (
    <>
      {trail.map((p, i) => (
        <span
          key={p.id}
          className="pointer-events-none fixed z-[9998] h-1 w-1 rounded-full bg-accent/50"
          style={{
            left: p.x,
            top: p.y,
            opacity: (i + 1) / trail.length * 0.5,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-difference"
        animate={{ x: pos.x - 10, y: pos.y - 10, scale: hover ? 1.45 : 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      >
        <div
          className={`h-5 w-5 rounded-full border-2 ${hover ? 'border-accent bg-accent/40' : 'border-white/80'}`}
        />
      </motion.div>
    </>
  )
}
