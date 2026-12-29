'use client'

import { motion, useReducedMotion, type Variants } from 'motion/react'
import type { ReactNode } from 'react'

const ease = [0.22, 1, 0.36, 1] as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } },
}

type Props = {
  children: ReactNode
  className?: string
  delay?: number
  stagger?: number
  as?: 'div' | 'section' | 'ul' | 'li' | 'article' | 'header'
  amount?: number
}

/** Fades content up the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0, stagger = 0.08, as = 'div', amount = 0.25 }: Props) {
  const reduce = useReducedMotion()
  const Cmp = motion[as]
  // Same element whether or not motion is reduced, so server and client markup match.
  return (
    <Cmp
      className={className}
      {...(reduce ? { initial: false, animate: 'show' } : { initial: 'hidden', whileInView: 'show' })}
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {children}
    </Cmp>
  )
}

/** A child of <Reveal> that takes part in the stagger. */
export function RevealItem({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: Props['as'] }) {
  const Cmp = motion[as]
  return (
    <Cmp className={className} variants={fadeUp}>
      {children}
    </Cmp>
  )
}
