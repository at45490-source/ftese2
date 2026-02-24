"use client"

import { motion } from "framer-motion"

export function InvitationCard() {

  return (
    <motion.div
      className="relative min-h-screen w-full flex flex-col items-center py-16 px-4 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      style={{
        background:
          "linear-gradient(165deg, oklch(0.16 0.025 265) 0%, oklch(0.12 0.02 260) 50%, oklch(0.14 0.022 255) 100%)",
      }}
    >
      {/* Subtle grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Soft glow behind content */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-80 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.35 0.06 80 / 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-xl flex flex-col items-center">
        {/* Top rule */}
        <motion.div
          className="w-24 h-px mb-12"
          style={{ background: "oklch(0.75 0.08 80 / 0.4)" }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        />

        {/* Pre-heading – titulli më i madh dhe më i dalluar sidomos në mobile */}
        <motion.p
          className="text-xl sm:text-2xl md:text-3xl tracking-[0.35em] uppercase mb-10 font-sans font-semibold"
          style={{ color: "oklch(0.96 0.04 85)" }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Ne po fejohemi
        </motion.p>

        {/* Emrat – më të mëdhenj në mobile, ngjyrë e qartë në background të errët */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          <h1
            className="text-5xl sm:text-6xl md:text-6xl lg:text-7xl font-light tracking-tight"
            style={{
              fontFamily: "var(--font-sans)",
              color: "oklch(0.99 0.01 85)",
              letterSpacing: "-0.02em",
            }}
          >
            Lindi
          </h1>
          <p
            className="text-base sm:text-lg tracking-[0.5em] my-4 font-sans font-light"
            style={{ color: "oklch(0.9 0.06 85)" }}
          >
            &
          </p>
          <h1
            className="text-5xl sm:text-6xl md:text-6xl lg:text-7xl font-light tracking-tight"
            style={{
              fontFamily: "var(--font-sans)",
              color: "oklch(0.99 0.01 85)",
              letterSpacing: "-0.02em",
            }}
          >
            Linda
          </h1>
        </motion.div>

        {/* Dots divider – jo diamant si dasmash1 */}
        <motion.div
          className="flex gap-3 mb-14"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          {[1, 2, 3].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "oklch(0.7 0.1 80 / 0.5)" }}
            />
          ))}
        </motion.div>

        {/* Date block – tekst më i dalluar në mobile */}
        <motion.div
          className="w-full max-w-sm py-6 px-8 mb-12 text-center rounded-sm"
          style={{
            border: "1px solid oklch(0.6 0.08 80 / 0.25)",
            background: "oklch(0.2 0.02 260 / 0.4)",
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <p
            className="text-xs sm:text-sm tracking-[0.35em] uppercase mb-2 font-sans font-semibold"
            style={{ color: "oklch(0.88 0.04 85)" }}
          >
            E Shtunë
          </p>
          <p
            className="text-2xl sm:text-3xl md:text-3xl font-light tracking-tight"
            style={{
              fontFamily: "var(--font-sans)",
              color: "oklch(0.99 0.01 85)",
            }}
          >
            20 Shtator 2026
          </p>
          <p
            className="text-base sm:text-base mt-2 font-sans font-light"
            style={{ color: "oklch(0.9 0.04 85)" }}
          >
            në orën shtatë mbremje
          </p>
        </motion.div>

        {/* Venue & details – layout i ndryshëm, jo rreshta me label */}
        <motion.div
          className="w-full space-y-8 mb-14"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          <div className="text-center">
            <p
              className="text-xl sm:text-2xl font-semibold tracking-tight"
              style={{ color: "oklch(0.99 0.01 85)" }}
            >
              Emerald Hotel
            </p>
            <p
              className="text-base sm:text-lg mt-2 font-sans font-light leading-relaxed"
              style={{ color: "oklch(0.88 0.04 85)" }}
            >
              Rruga Prishtinë-Skopje, Preoc, Prishtinë, Kosovë
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-center">
            <p
              className="text-sm sm:text-base tracking-[0.2em] uppercase font-sans font-medium"
              style={{ color: "oklch(0.9 0.04 85)" }}
            >
              Ceremonia 19:00
            </p>
            <span
              className="hidden sm:inline w-px h-4 self-center"
              style={{ background: "oklch(0.6 0.08 80 / 0.3)" }}
            />
            <p
              className="text-sm sm:text-base tracking-[0.2em] uppercase font-sans font-medium"
              style={{ color: "oklch(0.9 0.04 85)" }}
            >
              Pritja 18:00 - 19:00
            </p>
          </div>
        </motion.div>

        {/* Quote – më i dalluar në background të errët */}
        <motion.p
          className="text-base sm:text-lg font-serif italic text-center max-w-xs mb-12 leading-relaxed"
          style={{ color: "oklch(0.9 0.04 85)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
        >
          &ldquo;Dy shpirtra me një mendim, dy zemra që rrahin si një.&rdquo;
        </motion.p>

        {/* Bottom rule */}
        <motion.div
          className="w-24 h-px mt-14"
          style={{ background: "oklch(0.75 0.08 80 / 0.3)" }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
        />
      </div>
    </motion.div>
  )
}
