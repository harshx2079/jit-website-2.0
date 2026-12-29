'use client'

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

const PULL = 0.3
const MAX = 8 // px

/**
 * Always the same element on server and client (no early return for reduced
 * motion, which would break hydration); reduced motion just skips the pull.
 *
 * Pulls its child gently towards a mouse pointer (at most 8px) and springs back on leave. */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 })
  const clamp = (v: number) => Math.max(-MAX, Math.min(MAX, v))
  return (
    <motion.span
      className={cn('inline-flex', className)}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        // Turned off in the CMS (Homepage → Effects), which the layout mirrors on <html>.
        if (reduce || e.pointerType !== 'mouse' || document.documentElement.dataset.fxCards === 'off') return
        const r = e.currentTarget.getBoundingClientRect()
        x.set(clamp((e.clientX - (r.left + r.width / 2)) * PULL))
        y.set(clamp((e.clientY - (r.top + r.height / 2)) * PULL))
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.span>
  )
}
