import type { MouseEvent, ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface TiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
}

const SPRING_CONFIG = { stiffness: 240, damping: 20, mass: 0.55 }

export function TiltCard({ children, className = '', maxTilt = 7.5 }: TiltCardProps) {
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const sheenOpacity = useMotionValue(0)

  const smoothX = useSpring(mouseX, SPRING_CONFIG)
  const smoothY = useSpring(mouseY, SPRING_CONFIG)
  const smoothOpacity = useSpring(sheenOpacity, { stiffness: 240, damping: 26 })

  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt])
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt])

  const sheenX = useTransform(smoothX, [0, 1], ['0%', '100%'])
  const sheenY = useTransform(smoothY, [0, 1], ['0%', '100%'])
  const background = useMotionTemplate`radial-gradient(360px circle at ${sheenX} ${sheenY}, rgba(15, 76, 129, 0.13), rgba(255, 255, 255, 0.5) 42%, transparent 72%)`

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    mouseX.set((e.clientX - rect.left) / rect.width)
    mouseY.set((e.clientY - rect.top) / rect.height)
    sheenOpacity.set(1)
  }

  const handleMouseLeave = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
    sheenOpacity.set(0)
  }

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative h-full will-change-transform hover:shadow-[0_18px_40px_rgba(15,76,129,0.12)] ${className}`}
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background, opacity: smoothOpacity }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-20"
        />
      </motion.div>
    </div>
  )
}
