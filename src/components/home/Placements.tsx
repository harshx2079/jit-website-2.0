import { ArrowRight, Quote } from 'lucide-react'
import Image from 'next/image'

import type { Homepage } from '@/payload-types'
import { asImage } from '@/lib/media'
import { cn } from '@/lib/utils'

import { CountUp } from '../ui/CountUp'
import { DrawLine } from '../ui/DrawLine'
import { Icon } from '../ui/Icon'
import { Photo } from '../ui/Photo'
import { Reveal, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SmartLink } from '../ui/SmartLink'

/** Only verified statistics are shown; everything else here is editorial content. */
export function Placements({ data }: { data: NonNullable<Homepage['placements']> }) {
  if (data.enabled === false) return null
  const stats = (data.stats ?? []).filter((s) => s.verified).slice(0, 4)
  const highlights = data.highlights ?? []
  const recruiters = data.recruiters ?? []
  const story = data.story?.quote ? data.story : null
  const storyPhoto = asImage(story?.photo)
  if (!data.heading && !stats.length && !highlights.length) return null

  return (
    <section className="section-y relative bg-warm" aria-labelledby="placements-heading">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-warm" />
      <div className="container-site relative grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="relative lg:col-span-5">
          <RevealItem>
            <Photo media={data.image} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/5] rounded-[28px] shadow-lift max-lg:aspect-[16/11]" />
          </RevealItem>
          {story && (
            <RevealItem className="relative -mt-24 ml-6 max-w-sm rounded-2xl bg-white p-6 shadow-lift sm:ml-10 lg:-mr-10">
              <Quote className="size-7 text-orange" aria-hidden />
              <blockquote className="mt-3 font-display text-[1.02rem] leading-relaxed font-medium text-navy">“{story.quote}”</blockquote>
              {(story.name || story.detail) && (
                <figcaption className="mt-4 flex items-center gap-3">
                  {storyPhoto && <Image src={storyPhoto.url} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />}
                  <span className="text-sm leading-tight">
                    {story.name && <span className="block font-semibold text-navy">{story.name}</span>}
                    {story.detail && <span className="block text-muted">{story.detail}</span>}
                  </span>
                </figcaption>
              )}
            </RevealItem>
          )}
        </Reveal>

        <Reveal className="lg:col-span-7 lg:pt-6">
          <SectionHeading id="placements-heading" eyebrow={data.eyebrow} heading={data.heading} intro={data.intro} />

          {stats.length > 0 && (
            <RevealItem>
              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line shadow-soft sm:grid-cols-4">
                {stats.map((s, i) => (
                  <div key={s.id ?? s.label} className="flex flex-col bg-white p-5">
                    <DrawLine className="order-3 mt-3 w-8" delay={0.2 + i * 0.12} />
                    <dt className="order-2 mt-1 text-[0.8rem] leading-snug text-muted">{s.label}</dt>
                    <dd className="order-1 font-display text-[2rem] leading-none font-extrabold tracking-tight text-navy">
                      <CountUp value={s.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </RevealItem>
          )}

          {highlights.length > 0 && (
            <ul className={cn('mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2')}>
              {highlights.map((h) => (
                <RevealItem as="li" key={h.id ?? h.title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-orange shadow-soft">
                    <Icon name={h.icon} fallback="briefcase" className="size-5" />
                  </span>
                  <span>
                    <span className="block font-display font-bold text-navy">{h.title}</span>
                    {h.text && <span className="mt-1 block text-[0.92rem] leading-relaxed text-ink/70">{h.text}</span>}
                  </span>
                </RevealItem>
              ))}
            </ul>
          )}

          {recruiters.length > 0 && (
            <RevealItem>
              <div className="mt-12 border-t border-line pt-7">
                <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Recruiters on campus</p>
                <ul className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4">
                  {recruiters.map((r) => {
                    const logo = asImage(r.logo)
                    return (
                      <li key={r.id ?? r.name}>
                        {logo ? (
                          <Image src={logo.url} alt={r.name} width={120} height={36} className="h-8 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
                        ) : (
                          <span className="font-display text-[0.95rem] font-semibold text-navy/70">{r.name}</span>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            </RevealItem>
          )}

          {data.cta?.url && (
            <RevealItem className="mt-10">
              <SmartLink href={data.cta.url} newTab={data.cta.newTab} className="group inline-flex items-center gap-2 font-display font-semibold text-navy">
                <span className="border-b-2 border-orange pb-0.5">{data.cta.label || 'Placement cell'}</span>
                <ArrowRight className="size-4 text-orange transition-transform group-hover:translate-x-1" aria-hidden />
              </SmartLink>
            </RevealItem>
          )}
        </Reveal>
      </div>
    </section>
  )
}
