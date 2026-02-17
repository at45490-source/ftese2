"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function getTimeLeft(target: Date): TimeLeft {
  const diff = target.getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

interface CountdownProps {
  visible: boolean
  targetDate: Date
}

export function Countdown({ visible, targetDate }: CountdownProps) {
  const [time, setTime] = useState<TimeLeft>(getTimeLeft(targetDate))
  const [show, setShow] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => setTime(getTimeLeft(targetDate)), 1000)
    return () => clearInterval(interval)
  }, [targetDate])

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setShow(true), 600)
      return () => clearTimeout(t)
    }
  }, [visible])

  if (!visible) return null

  return (
    <motion.section
      className="mx-auto max-w-lg px-4 py-12"
      initial={{ opacity: 0, y: 12 }}
      animate={show ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      <div className="flex flex-col items-center gap-6">
        <p
          className="font-sans text-sm tracking-[0.35em] uppercase"
          style={{ color: "oklch(0.65 0.05 80 / 0.9)" }}
        >
          Numërojmë ditët
        </p>
        <div className="flex items-center gap-3 md:gap-6">
          <TimeBlock value={time.days} label="Ditë" />
          <span className="mb-4 text-xl font-serif" style={{ color: "oklch(0.65 0.08 80 / 0.5)" }}>:</span>
          <TimeBlock value={time.hours} label="Orë" />
          <span className="mb-4 text-xl font-serif" style={{ color: "oklch(0.65 0.08 80 / 0.5)" }}>:</span>
          <TimeBlock value={time.minutes} label="Minuta" />
          <span className="mb-4 text-xl font-serif" style={{ color: "oklch(0.65 0.08 80 / 0.5)" }}>:</span>
          <TimeBlock value={time.seconds} label="Sekonda" />
        </div>
      </div>
    </motion.section>
  )
}

function TimeBlock({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className="flex h-16 w-16 items-center justify-center rounded-sm md:h-20 md:w-20"
        style={{
          border: "1px solid oklch(0.55 0.08 80 / 0.35)",
          background: "oklch(0.2 0.02 260 / 0.5)",
        }}
      >
        <span
          className="font-sans text-2xl font-light tabular-nums md:text-3xl"
          style={{ color: "oklch(0.95 0.01 85)" }}
        >
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span
        className="font-sans text-[10px] tracking-[0.25em] uppercase md:text-xs"
        style={{ color: "oklch(0.6 0.05 80 / 0.8)" }}
      >
        {label}
      </span>
    </div>
  )
}
