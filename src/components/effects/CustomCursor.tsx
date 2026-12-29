'use client'

import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

const INTERACTIVE = 'a, button, [role="button"], summary, label, [data-cursor]'
const NATIVE = 'input, textarea, select, [contenteditable="true"], iframe'

/**
 * A small dot that tracks the pointer exactly, and a ring that follows it on a
 * spring. The ring grows over links and buttons and shows a short label over
 * anything marked data-cursor="View". It is only mounted for a fine pointer
 * with motion allowed; the native cursor returns over text fields and when
 * the pointer leaves the window.
 */
export default function CustomCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 420, damping: 34, mass: 0.6 })
  const [state, setState] = useState<{ on: boolean; hover: boolean; label: string | null; native: boolean; down: boolean }>({
    on: false,
    hover: false,
    label: null,
    native: false,
    down: false,
  })

  useEffect(() => {
    const root = document.documentElement
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target as Element | null
      const native = Boolean(t?.closest?.(NATIVE))
      const hit = t?.closest?.(INTERACTIVE) as HTMLElement | null
      const label = (t?.closest?.('[data-cursor]') as HTMLElement | null)?.dataset.cursor || null
      root.classList.toggle('custom-cursor', !native)
      setState((s) =>
        s.on && s.hover === Boolean(hit) && s.label === label && s.native === native ? s : { ...s, on: true, hover: Boolean(hit), label, native },
      )
    }
    const leave = () => {
      root.classList.remove('custom-cursor')
      setState((s) => ({ ...s, on: false }))
    }
    const down = () => setState((s) => ({ ...s, down: true }))
    const up = () => setState((s) => ({ ...s, down: false }))
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    window.addEventListener('blur', leave)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => {
      root.classList.remove('custom-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      window.removeEventListener('blur', leave)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [x, y])

  const shown = state.on && !state.native
  const size = state.label ? 64 : state.hover ? 50 : 32
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        className="absolute top-0 left-0 grid place-items-center rounded-full border border-white mix-blend-difference"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: size,
          height: size,
          opacity: shown ? 1 : 0,
          scale: state.down ? 0.85 : 1,
          backgroundColor: state.label ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0)',
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
      >
        {state.label && (
          <span className="font-display text-[0.62rem] font-bold tracking-[0.08em] text-black uppercase">{state.label}</span>
        )}
      </motion.div>
      <motion.div
        className="absolute top-0 left-0 size-1.5 rounded-full bg-orange"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: shown && !state.label ? 1 : 0, scale: state.hover ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  )
}
