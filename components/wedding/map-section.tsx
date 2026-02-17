"use client"

import { useEffect, useState } from "react"
import { MapPin, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface MapSectionProps {
  visible: boolean
}

export function MapSection({ visible }: MapSectionProps) {
  const [show, setShow] = useState(false)
  const [mapOpen, setMapOpen] = useState(false)

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setShow(true), 800)
      return () => clearTimeout(t)
    }
  }, [visible])

  if (!visible) return null

  return (
    <>
      <motion.section
        className="mx-auto max-w-lg px-4 py-8"
        initial={{ opacity: 0, y: 12 }}
        animate={show ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-px w-10" style={{ background: "oklch(0.6 0.08 80 / 0.4)" }} />
            <MapPin className="h-4 w-4" style={{ color: "oklch(0.7 0.1 80)" }} />
            <div className="h-px w-10" style={{ background: "oklch(0.6 0.08 80 / 0.4)" }} />
          </div>
          <p
            className="font-sans text-sm text-center"
            style={{ color: "oklch(0.72 0.04 80 / 0.9)" }}
          >
            Emerald Hotel, Preoc, Prishtinë, Kosovë
          </p>
          <button
            type="button"
            onClick={() => setMapOpen(true)}
            className="mt-2 rounded-sm px-8 py-3 font-sans text-xs tracking-[0.3em] uppercase transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-offset-transparent"
            style={{
              border: "1px solid oklch(0.6 0.08 80 / 0.5)",
              color: "oklch(0.85 0.04 80)",
              background: "transparent",
            }}
          >
            Shiko vendndodhjen
          </button>
        </div>
      </motion.section>

      <AnimatePresence>
        {mapOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "oklch(0.12 0.02 260 / 0.9)", backdropFilter: "blur(8px)" }}
            role="dialog"
            aria-modal="true"
            aria-label="Harta e vendndodhjes"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMapOpen(false)}
          >
            <motion.div
              className="relative w-full max-w-2xl overflow-hidden rounded-sm shadow-2xl"
              style={{
                border: "1px solid oklch(0.5 0.06 80 / 0.3)",
                background: "oklch(0.18 0.02 260)",
              }}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="flex items-center justify-between px-6 py-4"
                style={{ borderBottom: "1px solid oklch(0.5 0.06 80 / 0.25)" }}
              >
                <h3 className="font-sans text-lg font-medium" style={{ color: "oklch(0.92 0.01 85)" }}>
                  Vendndodhja
                </h3>
                <button
                  type="button"
                  onClick={() => setMapOpen(false)}
                  className="rounded-sm p-1 transition-colors hover:opacity-80 focus:outline-none"
                  style={{ color: "oklch(0.7 0.04 80)" }}
                  aria-label="Mbyll hartën"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="aspect-video w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2942.6807!2d21.2451!3d42.6196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1354842a7b4a0a6f%3A0x8b8f8f8f8f8f8f8f!2sEmerald+Hotel%2C+Preoce%2C+Prishtina%2C+Kosovo!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Vendndodhja në Google Maps"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
