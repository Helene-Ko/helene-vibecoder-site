'use client'

import { useEffect, useRef } from 'react'
import { useThemeContext } from '@/components/providers/ThemeContext'

export default function P5Background() {
  const host = useRef(null)
  const { theme, mounted } = useThemeContext()

  useEffect(() => {
    if (!mounted || !host.current) return
    let inst = null
    let cancelled = false

    import('p5').then((p5mod) => {
      if (cancelled || !host.current) return
      const p5 = p5mod.default

      const sketch = (s) => {
        let w = 0
        let h = 0
        let mx = 0
        let my = 0

        s.setup = () => {
          w = s.windowWidth
          h = s.windowHeight
          s.createCanvas(w, h).parent(host.current)
          s.noStroke()
        }

        s.windowResized = () => {
          w = s.windowWidth
          h = s.windowHeight
          s.resizeCanvas(w, h)
        }

        s.mouseMoved = () => {
          mx = s.mouseX
          my = s.mouseY
        }

        s.draw = () => {
          const dark = document.documentElement.classList.contains('dark')
          s.clear()
          const base = dark ? 12 : 248
          const accent = dark ? 192 : 120
          for (let i = 0; i < 5; i++) {
            const t = s.frameCount * 0.008 + i * 0.7
            const yBase = h * 0.35 + Math.sin(t) * (h * 0.08) + (my / h - 0.5) * 40
            for (let x = 0; x < w + 40; x += 18) {
              const n = s.noise(x * 0.004 + i, t)
              const y = yBase + n * 90 + (mx / w - 0.5) * 30
              const alpha = dark ? 35 + n * 55 : 15 + n * 35
              s.fill(accent, base - 40, 252, alpha)
              s.circle(x, y, 4 + n * 6)
            }
          }
        }
      }

      inst = new p5(sketch)
    })

    return () => {
      cancelled = true
      if (inst) {
        inst.remove()
        inst = null
      }
    }
  }, [mounted, theme])

  return (
    <div
      ref={host}
      className="pointer-events-none fixed inset-0 -z-10 opacity-80"
      aria-hidden
    />
  )
}
