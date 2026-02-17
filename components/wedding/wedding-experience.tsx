"use client"

import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ScratchReveal } from "./scratch-reveal"
import { InvitationCard } from "./invitation-card"
import { Countdown } from "./countdown"
import { MapSection } from "./map-section"
import { RsvpSection } from "./rsvp-section"

const FEJESE_DATE = new Date("2026-09-20T19:00:00")

type Stage = "scratch" | "transition" | "content"

export function WeddingExperience() {
  const [stage, setStage] = useState<Stage>("scratch")
  const [showContent, setShowContent] = useState(false)

  const handleScratchComplete = useCallback(() => {
    setStage("transition")
    setTimeout(() => {
      setStage("content")
      setShowContent(true)
    }, 400)
  }, [])

  return (
    <main className="relative w-full min-h-screen overflow-x-hidden">
      <AnimatePresence mode="wait">
        {stage === "scratch" && (
          <motion.div
            key="scratch"
            exit={{
              scale: 1.15,
              filter: "blur(20px) brightness(2)",
              opacity: 0,
            }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <ScratchReveal onComplete={handleScratchComplete} />
          </motion.div>
        )}

        {stage === "transition" && (
          <motion.div
            key="transition"
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              background:
                "radial-gradient(ellipse at center, oklch(0.99 0.01 85) 0%, oklch(0.95 0.02 80) 100%)",
            }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: [0, 0.8, 0.3], scale: [0.3, 1.5, 2] }}
              transition={{ duration: 2, ease: "easeOut" }}
              style={{
                background:
                  "radial-gradient(circle at center, oklch(0.9 0.1 80 / 0.6) 0%, oklch(0.95 0.05 85 / 0.3) 30%, transparent 70%)",
              }}
            />
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border"
                style={{
                  borderColor: "oklch(0.8 0.08 80 / 0.2)",
                  width: 100,
                  height: 100,
                }}
                initial={{ scale: 0, opacity: 0.5 }}
                animate={{ scale: [0, 4 + i * 2], opacity: [0.4, 0] }}
                transition={{
                  duration: 1.8,
                  delay: i * 0.2,
                  ease: "easeOut",
                }}
              />
            ))}
          </motion.div>
        )}

        {stage === "content" && (
          <motion.div
            key="content"
            className="relative w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background:
                "linear-gradient(165deg, oklch(0.16 0.025 265) 0%, oklch(0.12 0.02 260) 50%, oklch(0.14 0.022 255) 100%)",
            }}
          >
            <InvitationCard />
            <Countdown visible={showContent} targetDate={FEJESE_DATE} />
            <MapSection visible={showContent} />
            <RsvpSection visible={showContent} />
            <footer className="pb-16 pt-8 text-center">
              <p
                className="font-sans text-xs tracking-[0.3em] uppercase"
                style={{ color: "oklch(0.5 0.04 80 / 0.6)" }}
              >
                Qefsere & Abedin 2026
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
