'use client'

import { ArrowRight, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties } from 'react'

import type { Homepage, Media } from '@/payload-types'
import { focal } from '@/lib/media'
import { cn, toEmbedUrl } from '@/lib/utils'

import { buttonClass } from '../ui/Button'
import { CountUp } from '../ui/CountUp'
import { DrawLine } from '../ui/DrawLine'
import { Icon } from '../ui/Icon'
import { PhotoFallback } from '../ui/Photo'
import { SmartLink } from '../ui/SmartLink'
import { Magnetic } from '../effects/Magnetic'
import { VideoDialog } from '../ui/VideoDialog'

// The canvas loads after the page is interactive and never delays the hero photo.
const ParticleField = dynamic(() => import('../effects/ParticleField'), { ssr: false })

type Hero = NonNullable<Homepage['hero']>
type Img = Media & { url: string }

const ease = [0.22, 1, 0.36, 1] as const

export function Hero({ hero, images, particles = true }: { hero: Hero; images: Img[]; particles?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [videoOpen, setVideoOpen] = useState(false)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const fxY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '8%'])
  const headRef = useRef<HTMLSpanElement>(null)

  // Headline words lift and warm a little as a mouse pointer comes near them.
  useEffect(() => {
    const head = headRef.current
    const section = ref.current
    if (!head || !section || reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const words = Array.from(head.querySelectorAll<HTMLElement>('.word-near'))
    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        for (const w of words) {
          const r = w.getBoundingClientRect()
          const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
          w.style.setProperty('--p', Math.max(0, 1 - d / 220).toFixed(3))
        }
      })
    }
    const onLeave = () => words.forEach((w) => w.style.setProperty('--p', '0'))
    section.addEventListener('pointermove', onMove)
    section.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
    }
  }, [reduce])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0px', reduce ? '0px' : '-60px'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0.2])

  // Gentle auto-advance between photographs; stops with reduced motion.
  useEffect(() => {
    if (images.length < 2 || reduce) return
    const t = setInterval(() => setIndex((i) => (i + 1) % images.length), 8000)
    return () => clearInterval(t)
  }, [images.length, reduce, index])

  const stats = (hero.stats ?? []).filter((s) => s.verified).slice(0, 4)
  const embed = toEmbedUrl(hero.secondaryCta?.videoUrl)
  const words = (hero.headline || '').split(' ').filter(Boolean)
  const current = images[index]

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-navy-900 text-white" aria-label="Introduction">
      {/* Background photograph */}
      <motion.div className="absolute inset-0 -z-10" style={{ y: bgY }}>
        <AnimatePresence initial={false}>
          {current ? (
            <motion.div
              key={current.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            >
              <motion.div
                className="absolute inset-0"
                initial={{ scale: reduce ? 1 : 1.12 }}
                animate={{ scale: 1.02 }}
                transition={{ duration: 9, ease: 'easeOut' }}
              >
                <Image
                  src={current.url}
                  alt={current.alt || ''}
                  fill
                  priority={index === 0}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  sizes="100vw"
                  className="object-cover"
                  style={{ objectPosition: focal(current) ?? '70% 50%' }}
                />
              </motion.div>
            </motion.div>
          ) : (
            <PhotoFallback className="absolute inset-0" />
          )}
        </AnimatePresence>
      </motion.div>
      {/* Readability: navy wash on the left and along the bottom */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,29,51,0.92)_0%,rgba(10,29,51,0.78)_30%,rgba(10,29,51,0.28)_62%,rgba(10,29,51,0.05)_100%)] max-md:bg-[linear-gradient(180deg,rgba(10,29,51,0.55)_0%,rgba(10,29,51,0.85)_70%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-navy-900/90 to-transparent" />
      {/* Particle constellation, on its own parallax layer between the photo and the text */}
      {particles && (
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ y: fxY }}>
          {/* Always rendered (keeps server and client markup equal); it draws nothing when motion is reduced */}
          <ParticleField off={Boolean(reduce)} className="size-full [mask-image:linear-gradient(90deg,#000_0%,#000_55%,transparent_95%)] max-md:[mask-image:none]" />
        </motion.div>
      )}

      <div className="container-site flex min-h-[620px] flex-col justify-between pt-20 pb-8 md:min-h-[680px] md:pt-24 lg:min-h-[min(82vh,760px)]">
        <motion.div style={{ y: contentY, opacity: contentOpacity }} className="max-w-[620px]">
          {hero.eyebrow && (
            <motion.p
              className="font-display text-[0.78rem] font-semibold tracking-[0.32em] text-white/80 uppercase"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              {hero.eyebrow}
            </motion.p>
          )}
          <h1 className="mt-5 font-display text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.035em] text-white sm:text-[3.4rem] lg:text-[4.1rem]">
            <span className="sr-only">
              {hero.headline} {hero.highlight}
            </span>
            <span aria-hidden ref={headRef}>
              {words.map((w, i) => (
                <span key={`${w}-${i}`} className="word-near inline-block overflow-hidden pb-[0.08em] align-bottom" style={{ '--p': 0 } as CSSProperties}>
                  <motion.span
                    className="inline-block"
                    initial={{ y: reduce ? 0 : '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.09 }}
                  >
                    {w}&nbsp;
                  </motion.span>
                </span>
              ))}
              {hero.highlight && (
                <>
                  <br className="hidden sm:block" />
                  <span className="word-near inline-block overflow-hidden pb-[0.08em] align-bottom">
                    <motion.span
                      className="inline-block text-orange"
                      initial={{ y: reduce ? 0 : '105%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.9, ease, delay: 0.15 + words.length * 0.09 }}
                    >
                      {hero.highlight}
                    </motion.span>
                  </span>
                </>
              )}
            </span>
          </h1>
          {hero.intro && (
            <motion.p
              className="mt-6 max-w-[34rem] text-[1.05rem] leading-relaxed text-white/85 md:text-[1.12rem]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.55 }}
            >
              {hero.intro}
            </motion.p>
          )}
          <motion.div
            className="mt-9 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.7 }}
          >
            {hero.primaryCta?.url && (
              <Magnetic>
                <SmartLink href={hero.primaryCta.url} newTab={hero.primaryCta.newTab} className={buttonClass('primary')}>
                  {hero.primaryCta.label || 'Explore Programs'}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </SmartLink>
              </Magnetic>
            )}
            {embed ? (
              <Magnetic>
              <button type="button" onClick={() => setVideoOpen(true)} className={buttonClass('ghost-light')} data-cursor="Play">
                <span className="grid size-7 place-items-center rounded-full border border-white/60 transition group-hover:border-orange group-hover:bg-orange">
                  <Play className="ml-0.5 size-3 fill-current" aria-hidden />
                </span>
                {hero.secondaryCta?.label || 'Watch Campus Tour'}
              </button>
              </Magnetic>
            ) : hero.secondaryCta?.url ? (
              <SmartLink href={hero.secondaryCta.url} className={buttonClass('ghost-light')}>
                {hero.secondaryCta.label || 'Explore the campus'}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </SmartLink>
            ) : null}
          </motion.div>
        </motion.div>

        {(stats.length > 0 || images.length > 1) && (
          <motion.div
            className="mt-14 flex flex-col gap-6 border-t border-white/15 pt-7 lg:flex-row lg:items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.9 }}
          >
            {stats.length > 0 && (
              <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
                {stats.map((s, i) => (
                  <div key={s.id ?? s.label} className={cn('relative flex flex-col pl-10', i > 0 && 'lg:border-l lg:border-white/15 lg:pl-16')}>
                    {/* A <dl> group may hold only <dt> and <dd>, so the icon lives inside the <dt> */}
                    <dt className="order-2 text-[0.78rem] leading-snug text-white/70">
                      <Icon name={s.icon} className={cn('absolute top-1 left-0 size-7 text-white/85', i > 0 && 'lg:left-6')} />
                      {s.caption || s.label}
                    </dt>
                    <dd className="order-1 font-display text-[1.35rem] leading-tight font-bold text-white">
                      <CountUp value={s.value} /> {s.caption ? <span className="text-[1.05rem]">{s.label}</span> : null}
                      <DrawLine className="mt-2 w-6 bg-orange/80" delay={1.1 + i * 0.12} />
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {images.length > 1 && (
              <div className="flex items-center gap-2 lg:ml-auto">
                <SlideButton label="Previous photograph" onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}>
                  <ChevronLeft className="size-4" aria-hidden />
                </SlideButton>
                <SlideButton label="Next photograph" onClick={() => setIndex((i) => (i + 1) % images.length)}>
                  <ChevronRight className="size-4" aria-hidden />
                </SlideButton>
              </div>
            )}
          </motion.div>
        )}
      </div>

      {embed && (
        <VideoDialog src={embed} title={hero.secondaryCta?.label || 'Campus tour'} open={videoOpen} onClose={() => setVideoOpen(false)} />
      )}
    </section>
  )
}

function SlideButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-11 place-items-center rounded-full border border-white/40 text-white transition hover:border-white hover:bg-white hover:text-navy"
    >
      {children}
    </button>
  )
}
