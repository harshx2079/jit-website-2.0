import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { RevealItem } from './Reveal'

export function SectionHeading({
  eyebrow,
  heading,
  children,
  invert,
  className,
}: {
  eyebrow?: string | null
  heading?: string | null
  children?: ReactNode
  invert?: boolean
  className?: string
}) {
  return (
    <div className={cn('max-w-xl', className)}>
      {eyebrow && <RevealItem as="div"><p className="eyebrow">{eyebrow}</p></RevealItem>}
      {heading && (
        <RevealItem>
          <h2 className={cn('mt-3 text-[2rem] leading-[1.1] font-extrabold md:text-[2.6rem]', invert && 'text-white')}>{heading}</h2>
        </RevealItem>
      )}
      {children && <RevealItem>{children}</RevealItem>}
    </div>
  )
}
