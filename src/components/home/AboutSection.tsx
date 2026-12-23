import type { Homepage } from '@/payload-types'
import { asImages } from '@/lib/media'

import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Reveal, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { AboutCollage } from './AboutCollage'

export function AboutSection({ data }: { data: NonNullable<Homepage['about']> }) {
  if (data.enabled === false) return null
  const images = asImages(data.images)
  return (
    <section className="relative overflow-hidden py-20 lg:py-28" aria-labelledby="about-heading">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <SectionHeading eyebrow={data.eyebrow} heading={null} />
          <RevealItem>
            <h2 id="about-heading" className="mt-3 text-[2.1rem] leading-[1.08] font-extrabold md:text-[2.7rem]">
              {data.heading}
            </h2>
          </RevealItem>
          {data.body && (
            <RevealItem>
              <p className="mt-6 text-[1.06rem] leading-relaxed text-ink/80">{data.body}</p>
            </RevealItem>
          )}
          {(data.strengths?.length ?? 0) > 0 && (
            <RevealItem>
              <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
                {data.strengths!.map((s) => (
                  <li key={s.id ?? s.label} className="flex items-center gap-3 sm:px-4 sm:first:pl-0">
                    <Icon name={s.icon} className="size-7 shrink-0 text-orange" />
                    <span className="font-display text-[0.9rem] leading-snug font-semibold text-navy">{s.label}</span>
                  </li>
                ))}
              </ul>
            </RevealItem>
          )}
          {data.cta?.url && (
            <RevealItem className="mt-10">
              <Button href={data.cta.url} newTab={data.cta.newTab} variant="outline-orange">
                {data.cta.label || 'Know More About Us'}
              </Button>
            </RevealItem>
          )}
        </Reveal>
        <div className="lg:col-span-7">
          <AboutCollage images={images} videoUrl={data.videoUrl} />
        </div>
      </div>
    </section>
  )
}
