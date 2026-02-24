"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface ScratchRevealProps {
  onComplete: () => void
}

interface Sparkle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  life: number
  maxLife: number
  hue: number
}

export function ScratchReveal({ onComplete }: ScratchRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sparkleCanvasRef = useRef<HTMLCanvasElement>(null)
  const [revealPercent, setRevealPercent] = useState(0)
  const [isRevealed, setIsRevealed] = useState(false)
  const [showSubtitle, setShowSubtitle] = useState(false)
  const [showHint, setShowHint] = useState(true)
  const [showContinueBtn, setShowContinueBtn] = useState(false)
  const isDrawingRef = useRef(false)
  const lastPosRef = useRef<{ x: number; y: number } | null>(null)
  const sparklesRef = useRef<Sparkle[]>([])
  const sparkleFrameRef = useRef<number>(0)
  const checkIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const revealedRef = useRef(false)

  const calculateRevealPercent = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return 0
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return 0

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const pixels = imageData.data
    let cleared = 0
    const total = pixels.length / 4

    for (let i = 3; i < pixels.length; i += 16) {
      if (pixels[i] < 20) cleared += 4 // < 20 për të përfshirë edhe skrapin e lehtë (antialiasing)
    }

    return (cleared / total) * 100
  }, [])

  // Përqindja e zbuluar vetëm në qendër (ku janë emrat) – më e lehtë të arrihet
  const calculateCenterRevealPercent = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return 0
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return 0

    const w = canvas.width
    const h = canvas.height
    const x0 = Math.floor(w * 0.25)
    const y0 = Math.floor(h * 0.25)
    const cw = Math.floor(w * 0.5)
    const ch = Math.floor(h * 0.5)

    const imageData = ctx.getImageData(x0, y0, cw, ch)
    const pixels = imageData.data
    let cleared = 0
    const total = pixels.length / 4

    for (let i = 3; i < pixels.length; i += 12) {
      if (pixels[i] < 35) cleared += 4
    }

    return total === 0 ? 0 : (cleared / total) * 100
  }, [])

  const addSparkles = useCallback((x: number, y: number) => {
    for (let i = 0; i < 3; i++) {
      sparklesRef.current.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 3,
        vy: (Math.random() - 0.5) * 3 - 1,
        size: Math.random() * 3 + 1,
        opacity: 1,
        life: 0,
        maxLife: Math.random() * 40 + 20,
        hue: Math.random() * 30 + 35,
      })
    }
  }, [])

  const scratch = useCallback(
    (x: number, y: number) => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext("2d")
      if (!ctx) return

      const rect = canvas.getBoundingClientRect()
      const scaleX = canvas.width / rect.width
      const scaleY = canvas.height / rect.height
      const cx = (x - rect.left) * scaleX
      const cy = (y - rect.top) * scaleY

      ctx.globalCompositeOperation = "destination-out"

      if (lastPosRef.current) {
        const dx = cx - lastPosRef.current.x
        const dy = cy - lastPosRef.current.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const steps = Math.max(1, Math.floor(dist / 5))

        for (let i = 0; i <= steps; i++) {
          const px = lastPosRef.current.x + (dx * i) / steps
          const py = lastPosRef.current.y + (dy * i) / steps

          ctx.beginPath()
          ctx.arc(px, py, 58, 0, Math.PI * 2)
          ctx.fill()
        }
      } else {
        ctx.beginPath()
        ctx.arc(cx, cy, 58, 0, Math.PI * 2)
        ctx.fill()
      }

      lastPosRef.current = { x: cx, y: cy }
      addSparkles(x - rect.left, y - rect.top)

      if (showHint) setShowHint(false)
    },
    [addSparkles, showHint]
  )

  // Initialize the scratch overlay canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    // Draw the gold overlay
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height)
    grad.addColorStop(0, "#4a3d28")
    grad.addColorStop(0.3, "#8b7340")
    grad.addColorStop(0.5, "#c9a84c")
    grad.addColorStop(0.7, "#8b7340")
    grad.addColorStop(1, "#4a3d28")
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, rect.width, rect.height)

    // Add noise texture
    for (let i = 0; i < 30000; i++) {
      const px = Math.random() * rect.width
      const py = Math.random() * rect.height
      ctx.fillStyle = `rgba(${180 + Math.random() * 75}, ${160 + Math.random() * 60}, ${80 + Math.random() * 40}, ${Math.random() * 0.15})`
      ctx.fillRect(px, py, 1, 1)
    }

    // Add subtle shine streaks
    ctx.globalAlpha = 0.08
    for (let i = 0; i < 6; i++) {
      const sx = Math.random() * rect.width
      const streakGrad = ctx.createLinearGradient(sx, 0, sx + 100, rect.height)
      streakGrad.addColorStop(0, "transparent")
      streakGrad.addColorStop(0.5, "#d4af37")
      streakGrad.addColorStop(1, "transparent")
      ctx.fillStyle = streakGrad
      ctx.fillRect(sx, 0, 60, rect.height)
    }
    ctx.globalAlpha = 1

    // Reset composite
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr

    // Redraw at proper scale
    const ctx2 = canvas.getContext("2d")
    if (ctx2) {
      const grad2 = ctx2.createLinearGradient(0, 0, canvas.width, canvas.height)
      grad2.addColorStop(0, "#3d3220")
      grad2.addColorStop(0.25, "#7a6535")
      grad2.addColorStop(0.5, "#c9a84c")
      grad2.addColorStop(0.75, "#7a6535")
      grad2.addColorStop(1, "#3d3220")
      ctx2.fillStyle = grad2
      ctx2.fillRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < 50000; i++) {
        const px = Math.random() * canvas.width
        const py = Math.random() * canvas.height
        ctx2.fillStyle = `rgba(${180 + Math.random() * 75}, ${160 + Math.random() * 60}, ${80 + Math.random() * 40}, ${Math.random() * 0.12})`
        ctx2.fillRect(px, py, 1, 1)
      }
    }
  }, [])

  // Sparkle animation loop
  useEffect(() => {
    const sparkleCanvas = sparkleCanvasRef.current
    if (!sparkleCanvas) return
    const ctx = sparkleCanvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      sparkleCanvas.width = window.innerWidth
      sparkleCanvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const animate = () => {
      ctx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height)

      sparklesRef.current = sparklesRef.current.filter((p) => {
        p.life++
        p.x += p.vx
        p.y += p.vy
        p.vy -= 0.03
        const progress = p.life / p.maxLife
        const alpha = (1 - progress) * p.opacity

        if (alpha <= 0) return false

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue}, 80%, 65%, ${alpha})`
        ctx.fill()

        // Glow
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue}, 80%, 65%, ${alpha * 0.25})`
        ctx.fill()

        return true
      })

      sparkleFrameRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(sparkleFrameRef.current)
    }
  }, [])

  // Butoni "Vazhdo" shfaqet pas 3 sekondash që përdoruesi të mund të hapë ftesën gjithmonë
  useEffect(() => {
    const t = setTimeout(() => setShowContinueBtn(true), 5000)
    return () => clearTimeout(t)
  }, [])

  const triggerRevealAndComplete = useCallback(() => {
    if (revealedRef.current) return
    revealedRef.current = true
    setIsRevealed(true)
    setShowSubtitle(true)
    const canvas = canvasRef.current
    if (canvas) {
      const ctx = canvas.getContext("2d")
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    setTimeout(() => onComplete(), 600)
  }, [onComplete])

  // Përditëson vetëm përqindjen e zbuluar (shiriti i progresit). Faqja ndryshon VETËM kur klikohet "Vazhdo".
  useEffect(() => {
    checkIntervalRef.current = setInterval(() => {
      if (revealedRef.current) return
      const pct = calculateRevealPercent()
      setRevealPercent(pct)
    }, 300)

    return () => {
      if (checkIntervalRef.current) clearInterval(checkIntervalRef.current)
    }
  }, [calculateRevealPercent])

  // Mouse handlers
  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (isRevealed) return
      isDrawingRef.current = true
      lastPosRef.current = null
      scratch(e.clientX, e.clientY)
    },
    [isRevealed, scratch]
  )

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDrawingRef.current || isRevealed) return
      scratch(e.clientX, e.clientY)
    },
    [isRevealed, scratch]
  )

  const handlePointerUp = useCallback(() => {
    isDrawingRef.current = false
    lastPosRef.current = null
  }, [])

  return (
    <div
      className="relative h-screen w-full flex items-center justify-center overflow-hidden select-none"
      style={{
        background:
          "radial-gradient(ellipse at center, oklch(0.12 0.025 260) 0%, oklch(0.06 0.02 260) 60%, oklch(0.03 0.015 260) 100%)",
      }}
    >
      {/* Emrat nën scratch layer – titull dhe emra më të mëdhenj dhe më të dalluar (ngjyrë e qartë në background të zezë) */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-0 pointer-events-none">
        <p
          className="tracking-[0.4em] uppercase text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-6 font-sans font-medium"
          style={{ color: "oklch(0.95 0.04 85)", textShadow: "0 0 20px oklch(0.2 0.02 260 / 0.5)" }}
        >
          Ne po fejohemi
        </p>
        <h1 className="text-center leading-none">
          <span
            className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light"
            style={{
              fontFamily: "var(--font-script)",
              color: "oklch(0.96 0.05 85)",
              textShadow: "0 0 24px oklch(0.15 0.02 260 / 0.6), 0 2px 8px oklch(0.1 0.01 260 / 0.8)",
            }}
          >
            Lindi
          </span>
          <span
            className="block text-2xl sm:text-3xl md:text-4xl tracking-[0.3em] my-2 md:my-4 font-sans font-light"
            style={{ color: "oklch(0.9 0.06 85)", textShadow: "0 0 12px oklch(0.2 0.02 260 / 0.4)" }}
          >
            &
          </span>
          <span
            className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light"
            style={{
              fontFamily: "var(--font-script)",
              color: "oklch(0.96 0.05 85)",
              textShadow: "0 0 24px oklch(0.15 0.02 260 / 0.6), 0 2px 8px oklch(0.1 0.01 260 / 0.8)",
            }}
          >
            Linda
          </span>
        </h1>

        <AnimatePresence>
          {showSubtitle && (
            <motion.p
              className="mt-8 tracking-[0.3em] uppercase text-lg sm:text-xl md:text-2xl font-sans font-medium"
              style={{ color: "oklch(0.92 0.04 85)", textShadow: "0 0 16px oklch(0.2 0.02 260 / 0.4)" }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              Ne po fejohemi
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Glow when revealed */}
      <AnimatePresence>
        {isRevealed && (
          <motion.div
            className="absolute inset-0 z-[2] pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            style={{
              background:
                "radial-gradient(ellipse at center, oklch(0.78 0.13 80 / 0.2) 0%, transparent 60%)",
            }}
          />
        )}
      </AnimatePresence>

      {/* Scratch overlay canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-[5] touch-none"
        style={{
          width: "100%",
          height: "100%",
          cursor: isRevealed ? "default" : "crosshair",
          opacity: isRevealed ? 0 : 1,
          transition: "opacity 1s ease-out",
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        aria-label="Scratch to reveal the invitation"
      />

      {/* Sparkle canvas */}
      <canvas
        ref={sparkleCanvasRef}
        className="absolute inset-0 pointer-events-none z-[6]"
        aria-hidden="true"
      />

      {/* Scroll hint */}
      <AnimatePresence>
        {showHint && !isRevealed && (
          <motion.div
            className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 pointer-events-none"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            <span
              className="text-xs tracking-[0.3em] uppercase font-sans font-light"
              style={{ color: "oklch(0.75 0.1 80 / 0.5)" }}
            >
              Scratch to reveal
            </span>
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="opacity-50"
              animate={{ y: [0, 5, 0], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <path
                d="M12 2C12 2 8 6 8 10C8 12.2 9.8 14 12 14C14.2 14 16 12.2 16 10C16 6 12 2 12 2Z"
                stroke="oklch(0.75 0.1 80)"
                strokeWidth="1"
                fill="none"
              />
              <path
                d="M12 18V22M8 20L12 22L16 20"
                stroke="oklch(0.75 0.1 80)"
                strokeWidth="1"
                fill="none"
              />
            </motion.svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Butoni "Vazhdo" – më i dalluar, faqja ndryshon vetëm kur klikohet */}
      <AnimatePresence>
        {showContinueBtn && !isRevealed && (
          <motion.button
            type="button"
            onClick={triggerRevealAndComplete}
            className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 px-8 py-4 rounded-full text-base sm:text-lg font-sans font-semibold tracking-[0.25em] uppercase border-2 transition-all shadow-lg active:scale-[0.98]"
            style={{
              color: "oklch(0.12 0.02 260)",
              borderColor: "oklch(0.85 0.1 85)",
              background: "oklch(0.88 0.12 85)",
              boxShadow: "0 4px 20px oklch(0.3 0.05 80 / 0.5), 0 0 0 1px oklch(0.9 0.08 85 / 0.3)",
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            whileHover={{
              background: "oklch(0.95 0.08 85)",
              scale: 1.03,
              boxShadow: "0 6px 24px oklch(0.4 0.08 80 / 0.6)",
            }}
            whileTap={{ scale: 0.98 }}
          >
            Vazhdo →
          </motion.button>
        )}
      </AnimatePresence>

      {/* Progress bar */}
      {!isRevealed && (
        <div className="absolute bottom-0 left-0 right-0 h-[2px] z-20">
          <motion.div
            className="h-full"
            style={{
              width: `${Math.min(revealPercent / 25 * 100, 100)}%`,
              background:
                "linear-gradient(90deg, oklch(0.6 0.1 80), oklch(0.8 0.13 80))",
            }}
          />
        </div>
      )}
    </div>
  )
}
