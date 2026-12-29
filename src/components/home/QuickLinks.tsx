import type { Homepage } from '@/payload-types'

import { Icon } from '../ui/Icon'
import { Reveal, RevealItem } from '../ui/Reveal'
import { SmartLink } from '../ui/SmartLink'

export function QuickLinks({ data }: { data: NonNullable<Homepage['quickLinks']> }) {
  const items = data.items ?? []
  if (data.enabled === false || !items.length) return null
  return (
    <section aria-label="Quick links" className="relative z-10 -mt-px bg-white">
      <div className="container-site pt-8 lg:pt-10">
        <Reveal
          as="ul"
          stagger={0.05}
          className="grid grid-cols-2 overflow-hidden rounded-2xl border border-orange/15 bg-gradient-to-r from-orange-50/80 via-white to-orange-50/80 shadow-soft sm:grid-cols-3 lg:flex lg:rounded-full"
        >
          {items.map((l) => (
            <RevealItem as="li" key={l.id ?? l.url} className="border-orange/10 max-lg:border-b max-lg:odd:border-r lg:flex-1 lg:border-r lg:last:border-r-0">
              <SmartLink
                href={l.url}
                newTab={l.newTab}
                data-spotlight
                className="spotlight group relative flex h-full items-center gap-3 px-4 py-4 transition-colors hover:bg-orange-50/60 lg:justify-center lg:px-3"
              >
                <Icon name={l.icon} className="size-6 shrink-0 text-orange transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" />
                <span className="font-display text-[0.86rem] leading-tight font-semibold text-navy">{l.label}</span>
              </SmartLink>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
