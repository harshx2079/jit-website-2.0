import { ArrowUpRight, Megaphone } from 'lucide-react'

import type { Announcement, SiteSetting } from '@/payload-types'
import { cn } from '@/lib/utils'
import { SmartLink } from '../ui/SmartLink'
import { SocialIcon, socialLabel } from '../ui/SocialIcon'

type Props = {
  label?: string | null
  items: Announcement[]
  peetam?: { label?: string | null; url?: string | null; newTab?: boolean | null } | null
  social?: SiteSetting['social']
}

/**
 * Slim navy bar with a seamless, CSS-only ticker. The list is rendered twice so
 * it loops without a jump; the copy is hidden from screen readers and keyboard.
 * Hover or focus pauses it; with reduced motion it becomes a scrollable row.
 */
export function AnnouncementBar({ label, items, peetam, social }: Props) {
  const duration = Math.max(28, items.reduce((n, a) => n + a.text.length, 0) * 0.22)
  return (
    <div className="bg-navy text-white">
      <div className="container-site flex h-10 items-center gap-4 text-[0.8rem]">
        <span className="hidden shrink-0 items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-display font-semibold sm:inline-flex">
          <Megaphone className="size-3.5 text-orange" aria-hidden />
          {label || 'Announcements'}
        </span>

        {items.length > 0 ? (
          <div
            className="ticker relative min-w-0 flex-1 overflow-hidden motion-reduce:overflow-x-auto motion-reduce:no-scrollbar [mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)]"
            role="region"
            aria-label="Announcements"
          >
            <div className="ticker-track flex w-max" style={{ ['--ticker-duration' as string]: `${duration}s` }}>
              {[0, 1].map((copy) => (
                <ul key={copy} className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={copy === 1 || undefined}>
                  {items.map((a) => (
                    <li key={a.id} className="flex items-center gap-2 whitespace-nowrap">
                      {a.highlight ? (
                        <TickerLink a={a} copy={copy} className="rounded-full bg-orange/90 px-3 py-0.5 font-display font-semibold text-white hover:bg-orange" />
                      ) : (
                        <>
                          <span className="size-1.5 rounded-full bg-orange" aria-hidden />
                          <TickerLink a={a} copy={copy} className="font-medium text-white/90 hover:text-white" />
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1" />
        )}

        <div className="hidden shrink-0 items-center gap-4 md:flex">
          {peetam?.url && (
            <SmartLink href={peetam.url} newTab={peetam.newTab} className="inline-flex items-center gap-1 font-medium text-white/85 hover:text-white">
              {peetam.label || 'About Sharadha Peetham'}
              <ArrowUpRight className="size-3.5" aria-hidden />
            </SmartLink>
          )}
          {social && social.length > 0 && (
            <ul className="flex items-center gap-1 border-l border-white/15 pl-3">
              {social.map((s) => (
                <li key={s.id ?? s.platform}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${socialLabel[s.platform]} (opens in a new tab)`}
                    className="grid size-7 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
                  >
                    <SocialIcon platform={s.platform} className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

function TickerLink({ a, copy, className }: { a: Announcement; copy: number; className?: string }) {
  if (!a.url) return <span className={cn(className, 'hover:bg-inherit')}>{a.text}</span>
  return (
    <SmartLink href={a.url} className={cn('transition-colors', className)} tabIndex={copy === 1 ? -1 : undefined}>
      {a.text}
    </SmartLink>
  )
}
