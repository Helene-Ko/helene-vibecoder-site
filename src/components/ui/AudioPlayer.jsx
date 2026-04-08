'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX, Play, Pause } from 'lucide-react'

const SRC = '/audio/vibe-track.mp3'

export default function AudioPlayer() {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [bars, setBars] = useState(() => Array.from({ length: 12 }, () => 0.3))

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => {
      setBars(Array.from({ length: 12 }, () => 0.2 + Math.random() * 0.8))
    }, 90)
    return () => clearInterval(id)
  }, [playing])

  const toggle = async () => {
    const el = audio.current
    if (!el) return
    if (playing) {
      el.pause()
      setPlaying(false)
    } else {
      try {
        await el.play()
        setPlaying(true)
      } catch {
        console.warn('[Audio] Playback requires user gesture')
      }
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 shadow-lg backdrop-blur-md md:bottom-6 md:right-6">
      <audio ref={audio} src={SRC} loop muted={muted} />
      <button
        type="button"
        onClick={toggle}
        data-cursor-hover
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 text-accent transition hover:bg-accent/30"
        aria-label={playing ? 'Pause' : 'Play'}
      >
        {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 pl-0.5" />}
      </button>
      <div className="flex h-8 items-end gap-0.5 pr-1">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="w-1 rounded-full bg-accent"
            animate={{ height: `${h * 100}%` }}
            transition={{ duration: 0.08 }}
            style={{ minHeight: 4, maxHeight: 28 }}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={() => {
          setMuted((m) => !m)
          if (audio.current) audio.current.muted = !muted
        }}
        className="text-[var(--muted)] hover:text-accent"
        aria-label="Mute"
        data-cursor-hover
      >
        {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </button>
    </div>
  )
}
