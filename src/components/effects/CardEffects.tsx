'use client'

import { useEffect } from 'react'

const MAX_TILT = 6 // degrees

/**
 * One delegated listener drives every interactive card on the page, so the
 * cards themselves can stay server components:
 * - [data-spotlight] gets --x/--y for a soft highlight that follows the cursor
 * - [data-tilt] also tilts towards the cursor (data-tilt="3" for a smaller tilt)
 * Mounted only for a fine pointer with motion allowed.
 */
export default function CardEffects() {
  useEffect(() => {
    let current: HTMLElement | null = null
    let raf = 0
    let last: PointerEvent | null = null

    const reset = (el: HTMLElement) => {
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
      delete el.dataset.tilting
    }

    const apply = () => {
      raf = 0
      const e = last
      if (!e) return
      const el = (e.target as Element | null)?.closest?.('[data-spotlight]') as HTMLElement | null
      if (current && current !== el) reset(current)
      current = el
      if (!el) return
      const r = el.getBoundingClientRect()
      const px = e.clientX - r.left
      const py = e.clientY - r.top
      el.style.setProperty('--x', `${px}px`)
      el.style.setProperty('--y', `${py}px`)
      if (el.dataset.tilt !== undefined) {
        const max = Number(el.dataset.tilt) || MAX_TILT
        el.style.setProperty('--rx', `${((px / r.width - 0.5) * 2 * max).toFixed(2)}deg`)
        el.style.setProperty('--ry', `${(-(py / r.height - 0.5) * 2 * max).toFixed(2)}deg`)
        el.dataset.tilting = ''
      }
    }

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      last = e
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const leave = () => {
      if (current) reset(current)
      current = null
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])
  return null
}
