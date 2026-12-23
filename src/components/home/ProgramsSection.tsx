import { ArrowRight } from 'lucide-react'

import type { Homepage, Program } from '@/payload-types'

import { Icon } from '../ui/Icon'
import { Reveal, RevealItem } from '../ui/Reveal'
import { SmartLink } from '../ui/SmartLink'

export function ProgramsSection({ data, programs }: { data: NonNullable<Homepage['programs']>; programs: Program[] }) {
  if (data.enabled === false || !programs.length) return null
  return (
    <section className="pb-20 lg:pb-28" aria-labelledby="programs-heading">
      <div className="container-site">
        <div className="border-t border-line pt-14">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              {data.eyebrow && <RevealItem><p className="eyebrow">{data.eyebrow}</p></RevealItem>}
              <RevealItem>
                <h2 id="programs-heading" className="mt-3 text-[2rem] leading-tight font-extrabold md:text-[2.4rem]">
                  {data.heading}
                </h2>
              </RevealItem>
            </div>
            {data.viewAll?.url && (
              <RevealItem>
                <SmartLink href={data.viewAll.url} className="group inline-flex items-center gap-1.5 font-display text-sm font-semibold text-orange-600 hover:text-orange">
                  {data.viewAll.label || 'View All Programs'}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </SmartLink>
              </RevealItem>
            )}
          </Reveal>

          <Reveal as="ul" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5" stagger={0.08}>
            {programs.map((p) => (
              <RevealItem as="li" key={p.id}>
                <SmartLink
                  href={p.url}
                  className="group relative flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-line bg-white p-5 pr-14 xl:p-6 xl:pr-14 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:border-orange/30 hover:shadow-lift"
                >
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-orange transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-orange-50 text-orange transition-colors duration-500 group-hover:bg-orange group-hover:text-white">
                    <Icon name={p.icon} className="size-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[1.02rem] font-bold text-navy">{p.title}</span>
                    {p.subtitle && <span className="mt-0.5 block text-[0.9rem] text-muted">{p.subtitle}</span>}
                  </span>
                  <span className="absolute right-4 bottom-4 grid size-8 place-items-center rounded-full bg-orange text-white transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-rotate-45">
                    <ArrowRight className="size-4" aria-hidden />
                  </span>
                </SmartLink>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
