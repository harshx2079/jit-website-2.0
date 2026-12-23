'use client'

import { ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import Image from 'next/image'
import { useRef, useState } from 'react'

import type { Homepage, Media } from '@/payload-types'
import { asImage, focal } from '@/lib/media'
import { cn } from '@/lib/utils'

import { Icon } from '../ui/Icon'
import { PhotoFallback } from '../ui/Photo'
import { Reveal, RevealItem } from '../ui/Reveal'
import { SmartLink } from '../ui/SmartLink'

type Data = NonNullable<Homepage['campusLife']>
const ease = [0.22, 1, 0.36, 1] as const

/**
 * Text and activity tiles on the left, a large curved photograph on the right.
 * Hovering or focusing an activity that has its own photo brings that photo in.
 */
export function CampusLife({ data }: { data: Data }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const [active, setActive] = useState<number | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-6%', '6%'])

  if (data.enabled === false) return null
  const items = data.items ?? []
  const main = asImage(data.image)
  const shown = (active !== null && asImage(items[active]?.image as Media)) || main
  const activeLabel = active !== null ? items[active]?.label : null

  return (
    <section ref={ref} className="relative overflow-hidden bg-white" aria-labelledby="campus-heading">
      <div className="container-site grid min-h-[600px] items-center gap-10 py-20 lg:grid-cols-12 lg:py-24">
        <Reveal className="relative z-10 lg:col-span-6 xl:col-span-6">
          {data.eyebrow && <RevealItem><p className="eyebrow">{data.eyebrow}</p></RevealItem>}
          <RevealItem>
            <h2 id="campus-heading" className="mt-3 max-w-md text-[2rem] leading-[1.1] font-extrabold md:text-[2.4rem]">
              {data.heading}
            </h2>
          </RevealItem>
          {data.intro && (
            <RevealItem>
              <p className="mt-5 max-w-md leading-relaxed text-ink/75">{data.intro}</p>
            </RevealItem>
          )}
          {items.length > 0 && (
            <ul className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3" onMouseLeave={() => setActive(null)}>
              {items.map((it, i) => (
                <RevealItem as="li" key={it.id ?? it.label}>
                  <SmartLink
                    href={it.url}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onBlur={() => setActive(null)}
                    className={cn(
                      'group flex h-full flex-col items-center gap-2.5 rounded-2xl border border-line bg-white px-3 py-5 text-center shadow-soft transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:border-orange/40 hover:shadow-lift',
                      active === i && 'border-orange/40',
                    )}
                  >
                    <Icon name={it.icon} className="size-8 text-orange transition-transform duration-500 group-hover:scale-110" />
                    <span className="font-display text-[0.84rem] leading-tight font-semibold text-navy">{it.label}</span>
                    {it.description && <span className="text-[0.72rem] leading-snug text-muted">{it.description}</span>}
                  </SmartLink>
                </RevealItem>
              ))}
            </ul>
          )}
        </Reveal>

        <div className="relative -mx-5 h-[340px] sm:mx-0 sm:h-[420px] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[54%] lg:mx-0 lg:h-auto">
          <div className="absolute inset-0 overflow-hidden [clip-path:ellipse(100%_100%_at_100%_50%)] max-lg:rounded-none max-lg:[clip-path:none] max-sm:[clip-path:none] sm:rounded-3xl lg:rounded-none">
            <motion.div className="absolute -inset-y-[8%] inset-x-0" style={{ y: imgY }}>
              <AnimatePresence initial={false}>
                {shown ? (
                  <motion.div
                    key={shown.id}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease }}
                  >
                    <Image src={shown.url} alt={shown.alt || ''} fill sizes="(min-width:1024px) 48vw, 100vw" className="object-cover" style={{ objectPosition: focal(shown) }} />
                  </motion.div>
                ) : (
                  <PhotoFallback className="absolute inset-0" tone="warm" />
                )}
              </AnimatePresence>
            </motion.div>
            <AnimatePresence>
              {activeLabel && (
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-6 bottom-6 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 font-display text-sm font-semibold text-navy shadow-lg"
                >
                  {activeLabel}
                  <ArrowUpRight className="size-4 text-orange" aria-hidden />
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
