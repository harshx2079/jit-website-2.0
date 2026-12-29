import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'

import type { Event, Homepage } from '@/payload-types'
import { formatDate } from '@/lib/utils'

import { Photo } from '../ui/Photo'
import { Reveal, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SmartLink } from '../ui/SmartLink'

export const categoryLabel: Record<string, string> = {
  news: 'News',
  event: 'Event',
  workshop: 'Workshop',
  conference: 'Conference',
  achievement: 'Achievement',
  cultural: 'Cultural',
  sports: 'Sports',
  placement: 'Placement',
}

export function NewsEvents({ data, events }: { data: NonNullable<Homepage['news']>; events: Event[] }) {
  if (data.enabled === false || !events.length) return null
  const featuredIndex = Math.max(0, events.findIndex((e) => e.featured))
  const featured = events[featuredIndex]
  const rest = events.filter((_, i) => i !== featuredIndex)

  return (
    <section className="section-y bg-white" aria-labelledby="news-heading">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            id="news-heading"
            eyebrow={data.eyebrow}
            heading={data.heading}
            action={
              <SmartLink href="/events" className="link-underline group inline-flex items-center gap-1.5 font-display text-sm font-semibold text-orange-600 hover:text-orange">
                All news & events
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </SmartLink>
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <RevealItem as="article" className="group relative">
              <SmartLink href={`/events/${featured.slug}`} className="block" data-cursor="Read">
                <div className="relative overflow-hidden rounded-[22px]">
                  <span
                    aria-hidden
                    className="absolute top-4 left-4 z-10 rounded-xl bg-white/95 px-3 py-2 text-center font-display leading-none text-navy shadow-lift backdrop-blur transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] md:-translate-x-[calc(100%+1.5rem)] md:group-hover:translate-x-0"
                  >
                    <span className="block text-xl font-extrabold">{new Date(featured.date).getDate()}</span>
                    <span className="mt-1 block text-[0.65rem] font-bold tracking-[0.14em] text-orange-600 uppercase">
                      {new Date(featured.date).toLocaleString('en-IN', { month: 'short' })}
                    </span>
                  </span>
                  <Photo
                    media={featured.image}
                    sizes="(min-width:1024px) 56vw, 100vw"
                    className="aspect-[16/10]"
                    mark="JIT"
                    imgClassName="transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
                  />
                </div>
                <Meta e={featured} className="mt-6" />
                <h3 className="mt-3 text-[1.55rem] leading-snug font-bold transition-colors group-hover:text-orange-600 md:text-[1.8rem]">
                  {featured.title}
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink/75">{featured.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-navy">
                  Read more <ArrowRight className="size-4 text-orange transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </SmartLink>
            </RevealItem>
          </Reveal>

          {rest.length > 0 && (
            <Reveal as="ul" className="flex flex-col divide-y divide-line lg:col-span-5" stagger={0.1}>
              {rest.map((e) => (
                <RevealItem as="li" key={e.id} className="py-5 first:pt-0">
                  <SmartLink href={`/events/${e.slug}`} data-cursor="Read" className="group grid grid-cols-[112px_1fr] gap-5 sm:grid-cols-[150px_1fr]">
                    <div className="overflow-hidden rounded-xl">
                      <Photo
                        media={e.image}
                        sizes="160px"
                        className="aspect-[4/3]"
                        mark="JIT"
                        imgClassName="transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0">
                      <Meta e={e} />
                      <h3 className="mt-2 line-clamp-2 text-[1.05rem] leading-snug font-bold transition-colors group-hover:text-orange-600">{e.title}</h3>
                      <p className="mt-1 line-clamp-2 text-[0.9rem] text-ink/65">{e.excerpt}</p>
                    </div>
                  </SmartLink>
                </RevealItem>
              ))}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}

export function Meta({ e, className }: { e: Event; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8rem] ${className ?? ''}`}>
      <span className="rounded-full bg-orange-50 px-2.5 py-0.5 font-display font-semibold text-orange-600">{categoryLabel[e.category] ?? e.category}</span>
      <span className="inline-flex items-center gap-1 text-muted">
        <CalendarDays className="size-3.5" aria-hidden />
        <time dateTime={e.date}>{formatDate(e.date)}</time>
      </span>
      {e.location && (
        <span className="inline-flex items-center gap-1 text-muted">
          <MapPin className="size-3.5" aria-hidden />
          {e.location}
        </span>
      )}
    </p>
  )
}
