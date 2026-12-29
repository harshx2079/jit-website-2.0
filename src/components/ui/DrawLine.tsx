'use client'

import { motion, useReducedMotion } from 'motion/react'

import { cn } from '@/lib/utils'

/** A thin accent line that draws in from the left the first time it is seen. */
export function DrawLine({ className, delay = 0 }: { className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      aria-hidden
      className={cn('block h-[2px] origin-left rounded-full bg-orange', className)}
      initial={reduce ? false : { scaleX: 0 }}
      {...{ [reduce ? 'animate' : 'whileInView']: { scaleX: 1 } }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay }}
    />
  )
}
