'use client'

import { useEffect, useRef } from 'react'

type P = { x: number; y: number; vx: number; vy: number; r: number; c: string; a: number }

const COLORS = ['255,255,255', '255,255,255', '255,255,255', '33,168,220', '33,168,220', '245,130,32']
const LINK = 110 // px: particles closer than this are joined by a faint line
const REACH = 120 // px: how far the cursor's influence extends

/**
 * A light constellation of brand-coloured dots drawn on one <canvas>. Dots
 * drift, join with faint lines when close, and ease away from the cursor.
 * No library. The count scales with the area (about 40 on phones, 120 at
 * most), and drawing stops while the canvas is off screen or the tab is
 * hidden. With `off` (reduced motion) it renders nothing.
 */
export default function ParticleField({ className, off }: { className?: string; off?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || off) return

    let w = 0
    let h = 0
    let dpr = 1
    let parts: P[] = []
    let raf = 0
    let visible = true
    const mouse = { x: -9999, y: -9999, active: false }

    const seed = () => {
      const target = Math.round(Math.min(120, Math.max(36, (w * h) / 8000)))
      parts = Array.from({ length: target }, () => {
        const speed = 0.12 + Math.random() * 0.22
        const angle = Math.random() * Math.PI * 2
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 0.8 + Math.random() * 1.5,
          c: COLORS[Math.floor(Math.random() * COLORS.length)],
          a: 0.35 + Math.random() * 0.45,
        }
      })
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(2, window.devicePixelRatio || 1)
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }

    const frame = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        if (mouse.active) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const d = Math.hypot(dx, dy)
          if (d < REACH && d > 0.1) {
            const f = (1 - d / REACH) * 0.9
            p.x += (dx / d) * f
            p.y += (dy / d) * f
          }
        }
        p.x += p.vx
        p.y += p.vy
        if (p.x < -10) p.x = w + 10
        else if (p.x > w + 10) p.x = -10
        if (p.y < -10) p.y = h + 10
        else if (p.y > h + 10) p.y = -10
      }

      ctx.lineWidth = 0.6
      for (let i = 0; i < parts.length; i++) {
        const a = parts[i]
        for (let j = i + 1; j < parts.length; j++) {
          const b = parts[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < LINK * LINK) {
            ctx.strokeStyle = `rgba(255,255,255,${(1 - Math.sqrt(d2) / LINK) * 0.16})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      for (const p of parts) {
        let alpha = p.a
        if (mouse.active) {
          const d = Math.hypot(p.x - mouse.x, p.y - mouse.y)
          if (d < REACH * 1.4) {
            const k = 1 - d / (REACH * 1.4)
            alpha = Math.min(1, alpha + k * 0.5)
            ctx.strokeStyle = `rgba(245,130,32,${k * 0.35})`
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
        }
        ctx.fillStyle = `rgba(${p.c},${alpha})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(frame)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      if (visible && !document.hidden) raf = requestAnimationFrame(frame)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.active = mouse.x >= 0 && mouse.y >= 0 && mouse.x <= rect.width && mouse.y <= rect.height
    }
    const onLeave = () => (mouse.active = false)

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      start()
    })
    io.observe(canvas)
    document.addEventListener('visibilitychange', start)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    start()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', start)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [off])

  if (off) return null
  return <canvas ref={ref} aria-hidden className={className} />
}
