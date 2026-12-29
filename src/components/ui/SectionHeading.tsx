import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { RevealItem } from './Reveal'

/**
 * The one eyebrow / heading / intro pattern used by every homepage section.
 * Render it inside a <Reveal> so its parts stagger in. An optional action (a
 * "view all" link) sits to the right on wide screens.
 */
export function SectionHeading({
  id,
  eyebrow,
  heading,
  intro,
  action,
  invert,
  size = 'section',
  className,
}: {
  id?: string
  eyebrow?: string | null
  heading?: string | null
  intro?: ReactNode
  action?: ReactNode
  invert?: boolean
  size?: 'section' | 'display'
  className?: string
}) {
  const text = (
    <div className="max-w-2xl">
      {eyebrow && (
        <RevealItem>
          <p className="eyebrow inline-flex items-center gap-2">
            <span aria-hidden className="h-px w-6 bg-current" />
            {eyebrow}
          </p>
        </RevealItem>
      )}
      {heading && (
        <RevealItem>
          <h2 id={id} className={cn('mt-4', size === 'display' ? 'heading-display' : 'heading-section', invert ? 'text-white' : 'text-navy')}>
            {heading}
          </h2>
        </RevealItem>
      )}
      {intro && (
        <RevealItem>
          <div className={cn('mt-5 max-w-[65ch] text-[1.06rem] leading-relaxed', invert ? 'text-white/75' : 'text-ink/75')}>{intro}</div>
        </RevealItem>
      )}
    </div>
  )
  if (!action) return <div className={className}>{text}</div>
  return (
    <div className={cn('flex flex-wrap items-end justify-between gap-x-8 gap-y-4', className)}>
      {text}
      <RevealItem>{action}</RevealItem>
    </div>
  )
}
