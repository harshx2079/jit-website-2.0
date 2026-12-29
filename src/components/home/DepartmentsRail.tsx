'use client'

import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

import type { Department } from '@/payload-types'
import { asImage, focal } from '@/lib/media'
import { cn } from '@/lib/utils'

import { Icon } from '../ui/Icon'
import { PhotoFallback } from '../ui/Photo'
import { SmartLink } from '../ui/SmartLink'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Image-led department cards. On tablets and up they sit in a horizontal rail
 * (native scrolling with snap points, arrows and dots); on phones they stack in
 * a two-column grid so nothing depends on sideways scrolling.
 */
export function DepartmentsRail({ departments }: { departments: Department[] }) {
  const railRef = useRef<HTMLUListElement>(null)
  const [page, setPage] = useState(0)
  const [pages, setPages] = useState(1)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)
  const reduce = useReducedMotion()
  const [inView, setInView] = useState<Set<number>>(() => new Set())
  const drag = useRef({ active: false, moved: false, startX: 0, startLeft: 0, lastX: 0, lastT: 0, v: 0, raf: 0 })

  // Cards that are only partly inside the rail are dimmed, so the fully visible set reads as the focus.
  useEffect(() => {
    const el = railRef.current
    if (!el || !window.matchMedia('(min-width: 768px)').matches) return
    const io = new IntersectionObserver(
      (entries) =>
        setInView((prev) => {
          const next = new Set(prev)
          for (const e of entries) {
            const i = Number((e.target as HTMLElement).dataset.index)
            if (e.intersectionRatio > 0.9) next.add(i)
            else next.delete(i)
          }
          return next
        }),
      { root: el, threshold: [0, 0.9, 1] },
    )
    el.querySelectorAll('li').forEach((li) => io.observe(li))
    return () => io.disconnect()
  }, [departments.length])

  // Drag to scroll with the mouse (touch and trackpads already scroll natively), with a little momentum.
  const onPointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    const el = railRef.current
    if (!el || e.pointerType !== 'mouse' || e.button !== 0 || el.scrollWidth <= el.clientWidth) return
    cancelAnimationFrame(drag.current.raf)
    drag.current = { ...drag.current, active: true, moved: false, startX: e.clientX, startLeft: el.scrollLeft, lastX: e.clientX, lastT: performance.now(), v: 0 }
  }
  const onPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const d = drag.current
    const el = railRef.current
    if (!d.active || !el) return
    const dx = e.clientX - d.startX
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true
      el.setPointerCapture(e.pointerId)
      el.style.scrollSnapType = 'none'
      el.style.scrollBehavior = 'auto'
      el.dataset.dragging = ''
    }
    if (!d.moved) return
    const now = performance.now()
    d.v = (e.clientX - d.lastX) / Math.max(1, now - d.lastT)
    d.lastX = e.clientX
    d.lastT = now
    el.scrollLeft = d.startLeft - dx
  }
  const endDrag = () => {
    const d = drag.current
    const el = railRef.current
    if (!d.active || !el) return
    d.active = false
    delete el.dataset.dragging
    const release = () => {
      el.style.scrollSnapType = ''
      el.style.scrollBehavior = ''
    }
    if (!d.moved || reduce) return release()
    let v = -d.v * 16
    const step = () => {
      el.scrollLeft += v
      v *= 0.93
      if (Math.abs(v) > 0.5) d.raf = requestAnimationFrame(step)
      else release()
    }
    d.raf = requestAnimationFrame(step)
  }

  const measure = useCallback(() => {
    const el = railRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft < max - 4)
    const n = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.05))
    setPages(n)
    setPage(max <= 0 ? 0 : Math.round((el.scrollLeft / max) * (n - 1)))
  }, [])

  useEffect(() => {
    measure()
    const el = railRef.current
    if (!el) return
    el.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      el.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  const scrollBy = (dir: 1 | -1) => {
    const el = railRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: reduce ? 'auto' : 'smooth' })
  }
  const goTo = (p: number) => {
    const el = railRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    el.scrollTo({ left: pages > 1 ? (max * p) / (pages - 1) : 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div className="relative">
      <div className="relative md:px-14">
        <ArrowButton side="left" disabled={!canPrev} onClick={() => scrollBy(-1)} />
        <ul
          ref={railRef}
          className="grid grid-cols-2 gap-3 sm:gap-4 md:no-scrollbar md:flex md:snap-x md:snap-mandatory md:overflow-x-auto md:scroll-smooth md:pb-1 md:[&:not([data-dragging])]:cursor-grab md:data-dragging:cursor-grabbing md:data-dragging:select-none"
          aria-label="Departments"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onDragStart={(e) => e.preventDefault()}
          onClickCapture={(e) => {
            // A drag should not also open the card it ended on.
            if (drag.current.moved) {
              e.preventDefault()
              e.stopPropagation()
              drag.current.moved = false
            }
          }}
        >
          {departments.map((d, i) => (
            <motion.li
              key={d.id}
              data-index={i}
              className={cn(
                'transition-opacity duration-500 md:w-[calc((100%-2rem)/3)] md:shrink-0 md:snap-start xl:w-[calc((100%-3rem)/4)]',
                inView.size > 0 && !inView.has(i) && 'md:opacity-45',
              )}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              {...(reduce ? { animate: { opacity: 1, y: 0 } } : { whileInView: { opacity: 1, y: 0 } })}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease, delay: Math.min(i, 4) * 0.08 }}
            >
              <DepartmentCard d={d} />
            </motion.li>
          ))}
        </ul>
        <ArrowButton side="right" disabled={!canNext} onClick={() => scrollBy(1)} />
      </div>
      {pages > 1 && (
        <div className="mt-7 hidden items-center justify-center gap-2 md:flex" role="group" aria-label="Choose a page of departments">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Page ${i + 1} of ${pages}`}
              aria-current={i === page || undefined}
              className={cn('h-2 rounded-full transition-all duration-500', i === page ? 'w-7 bg-orange' : 'w-2 bg-white/35 hover:bg-white/60')}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function DepartmentCard({ d }: { d: Department }) {
  const img = asImage(d.image)
  return (
    <SmartLink
      href={d.externalUrl || `/departments/${d.slug}`}
      data-spotlight
      data-tilt
      data-cursor="View"
      className="spotlight spotlight-light tilt group relative flex aspect-[3/4] min-h-64 w-full flex-col overflow-hidden rounded-2xl border border-white/20 bg-navy-800 sm:aspect-[4/5] md:aspect-[5/7] md:min-h-72"
    >
      {img ? (
        <Image
          src={img.url}
          alt=""
          fill
          sizes="(min-width:1280px) 18vw, (min-width:768px) 26vw, 50vw"
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
          style={{ objectPosition: focal(img) }}
        />
      ) : (
        <PhotoFallback className="absolute inset-0" />
      )}
      {!img && (
        <Icon name={d.icon} fallback="cpu" className="relative mx-4 mt-4 size-9 shrink-0 text-white/45 sm:mx-5 sm:mt-5" />
      )}
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/45 to-transparent transition-opacity duration-500 group-hover:from-navy-900 group-hover:via-navy-900/70" />
      {/* In normal flow under the icon, pushed to the bottom: long names grow the card instead of covering the icon. */}
      <span className="relative mt-auto flex flex-col p-4 pt-3 sm:p-5 sm:pt-3">
        <span className="font-display text-lg font-extrabold tracking-tight text-white sm:text-xl">{d.shortName}</span>
        <span className="mt-0.5 text-[0.85rem] leading-snug text-white/85">{d.name}</span>
        {d.summary && (
          <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
            <span className="overflow-hidden">
              <span className="mt-2 line-clamp-2 block text-[0.8rem] leading-relaxed text-white/70">{d.summary}</span>
            </span>
          </span>
        )}
        <span className="mt-3 inline-flex items-center gap-1 text-[0.8rem] font-semibold text-orange">
          Explore
          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </span>
      </span>
    </SmartLink>
  )
}

function ArrowButton({ side, disabled, onClick }: { side: 'left' | 'right'; disabled: boolean; onClick: () => void }) {
  const Ico = side === 'left' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={side === 'left' ? 'Previous departments' : 'More departments'}
      className={cn(
        'absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-white/5 text-white backdrop-blur transition hover:border-white hover:bg-white hover:text-navy disabled:pointer-events-none disabled:opacity-30 md:grid',
        side === 'left' ? 'left-0' : 'right-0',
      )}
    >
      <Ico className="size-5" aria-hidden />
    </button>
  )
}
