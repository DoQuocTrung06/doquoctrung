import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const

interface RevealBlockProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function RevealBlock({ children, className, delay = 0 }: RevealBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
