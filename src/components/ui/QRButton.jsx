'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { QrCode, X } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { SITE } from '@/lib/constants'

export default function QRButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setOpen(true)}
        data-cursor-hover
        className="fixed bottom-24 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/40 bg-accent/20 text-accent shadow-lg backdrop-blur md:bottom-32 md:right-6"
        aria-label="QR contact"
      >
        <QrCode className="h-7 w-7" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-md rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold">Быстрый контакт</h3>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-2 hover:bg-accent/10"
                  data-cursor-hover
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="flex flex-col items-center gap-2 rounded-2xl border border-[var(--border)] p-4">
                  <p className="text-sm text-[var(--muted)]">Telegram</p>
                  <QRCodeSVG value={SITE.telegram} size={120} fgColor="#c084fc" bgColor="transparent" />
                  <a href={SITE.telegram} className="text-sm text-accent underline" data-cursor-hover>
                    {SITE.telegramHandle}
                  </a>
                </div>
                <div className="flex flex-col items-center gap-2 rounded-2xl border border-[var(--border)] p-4">
                  <p className="text-sm text-[var(--muted)]">Сайт</p>
                  <QRCodeSVG value={SITE.url} size={120} fgColor="#c084fc" bgColor="transparent" />
                  <span className="break-all text-center text-xs text-[var(--muted)]">{SITE.url}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
