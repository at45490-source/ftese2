"use client"

import { useEffect, useState } from "react"
import { Check, X, Heart } from "lucide-react"
import { motion } from "framer-motion"
import { Confetti } from "./confetti"

interface RsvpSectionProps {
  visible: boolean
}

const WHATSAPP_NUMBER = "447723442982"

export function RsvpSection({ visible }: RsvpSectionProps) {
  const [show, setShow] = useState(false)
  const [response, setResponse] = useState<"attending" | "not-attending" | null>(null)
  const [message, setMessage] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setShow(true), 1000)
      return () => clearTimeout(t)
    }
  }, [visible])

  const handleSubmit = () => {
    let text = "Përgjigje për ftesën e fejesës:\n\n"
    text += response === "attending" ? "✅ Prano me gëzim" : "❌ Refuzoj me pendim"
    if (message.trim()) text += `\n\nMesazh: ${message.trim()}`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank")
    setSubmitted(true)
    if (response === "attending") setShowConfetti(true)
  }

  if (!visible) return null

  return (
    <>
      <Confetti active={showConfetti} />

      <motion.section
        className="mx-auto max-w-lg px-4 py-16"
        initial={{ opacity: 0, y: 12 }}
        animate={show ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        {!submitted ? (
          <div className="flex flex-col items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="h-px w-16" style={{ background: "oklch(0.6 0.08 80 / 0.4)" }} />
              <Heart className="h-4 w-4" style={{ color: "oklch(0.7 0.1 80 / 0.7)" }} />
              <div className="h-px w-16" style={{ background: "oklch(0.6 0.08 80 / 0.4)" }} />
            </div>

            <div className="text-center">
              <h2
                className="font-sans text-2xl sm:text-3xl md:text-4xl font-semibold"
                style={{ color: "oklch(0.99 0.01 85)" }}
              >
                Ju lutemi përgjigjuni
              </h2>
              <p className="mt-2 font-sans text-base sm:text-lg" style={{ color: "oklch(0.9 0.04 85)" }}>
                Do të na nderonte prania juaj.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={() => setResponse("attending")}
                className="flex items-center gap-2 rounded-sm border px-6 py-3 font-sans text-sm sm:text-base tracking-[0.2em] uppercase transition-all focus:outline-none focus:ring-1 focus:ring-oklch(0.65 0.1 80 / 0.5)"
                style={{
                  borderColor: response === "attending" ? "oklch(0.7 0.1 80)" : "oklch(0.5 0.06 80 / 0.5)",
                  background: response === "attending" ? "oklch(0.7 0.1 80 / 0.2)" : "transparent",
                  color: response === "attending" ? "oklch(0.98 0.04 85)" : "oklch(0.88 0.04 85)",
                }}
              >
                <Check className="h-5 w-5" />
                <span>Prano me gëzim</span>
              </button>
              <button
                type="button"
                onClick={() => setResponse("not-attending")}
                className="flex items-center gap-2 rounded-sm border px-6 py-3 font-sans text-sm sm:text-base tracking-[0.2em] uppercase transition-all focus:outline-none focus:ring-1 focus:ring-oklch(0.65 0.1 80 / 0.5)"
                style={{
                  borderColor: response === "not-attending" ? "oklch(0.5 0.03 80 / 0.6)" : "oklch(0.5 0.06 80 / 0.5)",
                  background: response === "not-attending" ? "oklch(0.4 0.02 80 / 0.3)" : "transparent",
                  color: response === "not-attending" ? "oklch(0.98 0.02 85)" : "oklch(0.88 0.04 85)",
                }}
              >
                <X className="h-5 w-5" />
                <span>Refuzoj me pendim</span>
              </button>
            </div>

            {response && (
              <motion.div
                className="flex w-full max-w-sm flex-col gap-4"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="rsvp-message"
                    className="font-sans text-sm sm:text-base tracking-[0.2em] uppercase font-medium"
                    style={{ color: "oklch(0.9 0.04 85)" }}
                  >
                    Lini një mesazh (opsional)
                  </label>
                  <textarea
                    id="rsvp-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    placeholder="Urimet tuaja të ngrohta..."
                    className="resize-none rounded-sm px-4 py-3 font-sans text-sm placeholder:opacity-50 focus:outline-none focus:ring-1 focus:ring-offset-0"
                    style={{
                      border: "1px solid oklch(0.5 0.06 80 / 0.4)",
                      background: "oklch(0.2 0.02 260 / 0.6)",
                      color: "oklch(0.9 0.01 85)",
                    }}
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="mt-2 rounded-sm border px-8 py-3 font-sans text-xs tracking-[0.3em] uppercase transition-all hover:opacity-90 focus:outline-none focus:ring-1 focus:ring-offset-0"
                  style={{
                    borderColor: "oklch(0.65 0.1 80 / 0.6)",
                    background: "oklch(0.65 0.1 80 / 0.15)",
                    color: "oklch(0.92 0.04 85)",
                  }}
                >
                  Dërgo përgjigjen
                </button>
              </motion.div>
            )}
          </div>
        ) : (
          <motion.div
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div
              className="flex h-16 w-16 items-center justify-center rounded-full border"
              style={{
                borderColor: "oklch(0.65 0.1 80 / 0.4)",
                background: "oklch(0.65 0.1 80 / 0.12)",
              }}
            >
              <Heart className="h-7 w-7" style={{ color: "oklch(0.75 0.1 80)" }} />
            </div>
            <div className="text-center">
              <h2
                className="font-sans text-2xl sm:text-3xl md:text-4xl font-semibold"
                style={{ color: "oklch(0.99 0.01 85)" }}
              >
                {response === "attending" ? "Faleminderit!" : "Do të na mungoni"}
              </h2>
              <p
                className="mt-3 max-w-xs font-sans text-base sm:text-lg leading-relaxed"
                style={{ color: "oklch(0.9 0.04 85)" }}
              >
                {response === "attending"
                  ? "Jemi të gëzuar që do të na bashkoheni në festën tonë të fejesës. Prania juaj do ta bëjë atë vërtet të paharrueshme."
                  : "Kuptojmë dhe vlerësojmë që na njoftuat. Do të jeni në zemrat tona në festën tonë të fejesës."}
              </p>
            </div>
            <div className="flex items-center gap-3 mt-4">
              <div className="h-px w-10" style={{ background: "oklch(0.6 0.08 80 / 0.3)" }} />
              <span className="font-serif text-base sm:text-lg italic font-medium" style={{ color: "oklch(0.9 0.04 85)" }}>
                L & L
              </span>
              <div className="h-px w-10" style={{ background: "oklch(0.6 0.08 80 / 0.3)" }} />
            </div>
          </motion.div>
        )}
      </motion.section>
    </>
  )
}
