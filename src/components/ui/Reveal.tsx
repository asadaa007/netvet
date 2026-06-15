import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { fadeInUp, viewportOnce } from '@/lib/motion'

type RevealProps = {
  children: ReactNode
  className?: string
  variants?: Variants
  delay?: number
  as?: 'div' | 'li' | 'section' | 'article'
}

/**
 * Scroll-triggered reveal wrapper. Centralizes Framer Motion config so
 * sections animate consistently and respect reduced-motion (handled in CSS).
 */
export function Reveal({
  children,
  className,
  variants = fadeInUp,
  delay = 0,
  as = 'div',
}: RevealProps) {
  const MotionTag = motion[as]
  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </MotionTag>
  )
}
