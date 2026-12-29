'use client'

import { Play } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import Image from 'next/image'
import { useRef, useState } from 'react'

import type { Media } from '@/payload-types'
import { focal } from '@/lib/media'
import { cn, toEmbedUrl } from '@/lib/utils'

import { PhotoFallback } from '../ui/Photo'
import { VideoDialog } from '../ui/VideoDialog'

type Img = Media & { url: string }
const ease = [0.22, 1, 0.36, 1] as const

/** Asymmetric three-photo collage with a soft offset shape and gentle parallax. */
export function AboutCollage({ images, videoUrl }: { images: Img[]; videoUrl?: string | null }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const ySlow = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [30, -30])
  const yFast = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -50])
  const embed = toEmbedUrl(videoUrl)
  const [a, b, c] = images

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className="absolute top-[-6%] right-[22%] bottom-[-4%] left-[26%] -z-10 -skew-x-6 rounded-[2rem] bg-orange-50" />
      <div className="grid grid-cols-12 gap-4 md:gap-5">
        <motion.div style={{ y: ySlow }} className="col-span-12 sm:col-span-7 sm:mt-8">
          <Frame img={a} className="aspect-[4/3.3]" sizes="(min-width:1024px) 34vw, (min-width:640px) 56vw, 100vw" delay={0}>
            {embed && (
              <button
                type="button"
                onClick={() => setOpen(true)}
                data-cursor="Play"
                aria-label="Play video about JIT"
                className="absolute bottom-6 left-1/2 grid size-16 -translate-x-1/2 place-items-center rounded-full bg-white/90 text-navy shadow-lg backdrop-blur transition hover:scale-105 hover:bg-white"
              >
                <span className="absolute inset-0 animate-ping rounded-full bg-white/40 motion-reduce:hidden" aria-hidden />
                <Play className="relative ml-1 size-5 fill-current" aria-hidden />
              </button>
            )}
          </Frame>
        </motion.div>
        <motion.div style={{ y: yFast }} className="col-span-12 grid grid-cols-2 gap-4 sm:col-span-5 sm:grid-cols-1 md:gap-5">
          <Frame img={b} className="aspect-[4/3] sm:aspect-[16/11]" sizes="(min-width:1024px) 24vw, 50vw" delay={0.12} />
          <Frame img={c} className="aspect-[4/3] sm:aspect-[16/11]" sizes="(min-width:1024px) 24vw, 50vw" delay={0.22} tone="warm" />
        </motion.div>
      </div>
      {embed && <VideoDialog src={embed} title="About JIT" open={open} onClose={() => setOpen(false)} />}
    </div>
  )
}

function Frame({
  img,
  className,
  sizes,
  delay,
  children,
  tone = 'navy',
}: {
  img?: Img
  className?: string
  sizes: string
  delay: number
  children?: React.ReactNode
  tone?: 'navy' | 'warm'
}) {
  const reduce = useReducedMotion()
  return (
    <motion.figure
      initial={reduce ? false : { opacity: 0, y: 30, clipPath: 'inset(8% 8% 8% 8% round 22px)' }}
      {...{ [reduce ? 'animate' : 'whileInView']: { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 22px)' } }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease, delay }}
      className={cn('group relative overflow-hidden rounded-[22px] bg-warm shadow-soft', className)}
    >
      {img ? (
        <Image
          src={img.url}
          alt={img.alt || ''}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
          style={{ objectPosition: focal(img) }}
        />
      ) : (
        <PhotoFallback className="absolute inset-0" tone={tone} />
      )}
      {children}
    </motion.figure>
  )
}
