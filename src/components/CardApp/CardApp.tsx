"use client"
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion"

export function CardApp({ children }: { children: React.ReactNode }) {
  // Pointer position in px inside the card, smoothed so the glow trails the cursor slightly.
  const x = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 })
  const y = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 })
  const opacity = useSpring(0, { stiffness: 200, damping: 30 })
  const background = useMotionTemplate`radial-gradient(400px circle at ${x}px ${y}px, rgba(63, 216, 250, 0.3), transparent 70%)`

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - rect.left)
    y.set(e.clientY - rect.top)
  }

  return (
    <div
      style={{ position: "relative", borderRadius: "0.5rem" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={(e) => {
        // Jump to the entry point so the glow doesn't slide in from the corner.
        const rect = e.currentTarget.getBoundingClientRect()
        x.jump(e.clientX - rect.left)
        y.jump(e.clientY - rect.top)
        opacity.set(1)
      }}
      onMouseLeave={() => opacity.set(0)}
    >
      {children}
      <motion.div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          pointerEvents: "none",
          background,
          opacity,
        }}
      />
    </div>
  )
}
