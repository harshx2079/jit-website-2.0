'use client'

import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'

/** A thin orange bar along the top of the window showing how far down the page you are. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const reduce = useReducedMotion()
  const spring = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 })
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-gradient-to-r from-orange to-[#ffb067]"
      style={{ scaleX: reduce ? scrollYProgress : spring }}
    />
  )
}
