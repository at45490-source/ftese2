"use client"

export function FloralCorner({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right"
}) {
  const rotations: Record<string, string> = {
    "top-left": "rotate(0deg)",
    "top-right": "rotate(90deg)",
    "bottom-right": "rotate(180deg)",
    "bottom-left": "rotate(270deg)",
  }

  const positions: Record<string, string> = {
    "top-left": "top-3 left-3",
    "top-right": "top-3 right-3",
    "bottom-left": "bottom-3 left-3",
    "bottom-right": "bottom-3 right-3",
  }

  return (
    <div
      className={`absolute ${positions[position]} w-16 h-16 md:w-20 md:h-20`}
      style={{ transform: rotations[position] }}
    >
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full opacity-40">
        <path
          d="M5 5 C5 5, 20 5, 30 10 C40 15, 35 25, 25 20 C15 15, 10 10, 5 5Z"
          stroke="oklch(0.7 0.1 80)"
          strokeWidth="0.8"
          fill="oklch(0.7 0.1 80 / 0.05)"
        />
        <path
          d="M5 5 C5 5, 5 20, 10 30 C15 40, 25 35, 20 25 C15 15, 10 10, 5 5Z"
          stroke="oklch(0.7 0.1 80)"
          strokeWidth="0.8"
          fill="oklch(0.7 0.1 80 / 0.05)"
        />
        <path
          d="M5 5 C10 10, 18 12, 22 18 C26 24, 20 30, 16 24 C12 18, 8 12, 5 5Z"
          stroke="oklch(0.7 0.1 80)"
          strokeWidth="0.6"
          fill="oklch(0.7 0.1 80 / 0.03)"
        />
        <path
          d="M30 10 Q35 8, 40 12"
          stroke="oklch(0.7 0.1 80)"
          strokeWidth="0.5"
          fill="none"
        />
        <path
          d="M10 30 Q8 35, 12 40"
          stroke="oklch(0.7 0.1 80)"
          strokeWidth="0.5"
          fill="none"
        />
        <circle cx="28" cy="12" r="1.5" fill="oklch(0.7 0.1 80 / 0.3)" />
        <circle cx="12" cy="28" r="1.5" fill="oklch(0.7 0.1 80 / 0.3)" />
        <circle cx="20" cy="20" r="1" fill="oklch(0.7 0.1 80 / 0.2)" />
      </svg>
    </div>
  )
}
