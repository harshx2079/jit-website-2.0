'use client'

import { ArrowUp } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { useState } from 'react'

const R = 21
const C = 2 * Math.PI * R

/** A back-to-top button whose ring fills as you scroll; it appears after the first screen. */
export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll()
  const reduce = useReducedMotion()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > 700))

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed right-4 bottom-4 z-40 grid size-12 place-items-center rounded-full bg-navy text-white shadow-lift transition-colors hover:bg-orange sm:right-6 sm:bottom-6"
        >
          <svg aria-hidden viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90">
            <circle cx="24" cy="24" r={R} fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="2" />
            <motion.circle
              cx="24"
              cy="24"
              r={R}
              fill="none"
              stroke="#f58220"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={C}
              style={{ pathLength: scrollYProgress }}
              className="transition-colors group-hover:stroke-white"
            />
          </svg>
          <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
