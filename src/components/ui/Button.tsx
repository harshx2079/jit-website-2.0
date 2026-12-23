import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { SmartLink } from './SmartLink'

type Variant = 'primary' | 'outline' | 'ghost-light' | 'outline-orange'

const styles: Record<Variant, string> = {
  primary:
    'bg-orange text-white shadow-[0_10px_24px_-12px_rgba(245,130,32,0.9)] hover:bg-orange-600 hover:shadow-[0_14px_30px_-12px_rgba(245,130,32,0.95)]',
  outline: 'border border-navy/15 bg-white text-navy hover:border-navy/30 hover:bg-warm',
  'outline-orange': 'border border-orange/60 bg-white text-orange-600 hover:bg-orange-50',
  'ghost-light': 'border border-white/35 bg-white/5 text-white backdrop-blur-sm hover:border-white/70 hover:bg-white/12',
}

export const buttonClass = (variant: Variant = 'primary', size: 'sm' | 'md' = 'md') =>
  cn(
    'group inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] active:scale-[0.98]',
    size === 'md' ? 'h-12 px-6 text-[0.95rem]' : 'h-10 px-4 text-sm',
    styles[variant],
  )

export function Button({
  href,
  newTab,
  children,
  variant = 'primary',
  size = 'md',
  arrow = true,
  className,
}: {
  href?: string | null
  newTab?: boolean | null
  children: ReactNode
  variant?: Variant
  size?: 'sm' | 'md'
  arrow?: boolean
  className?: string
}) {
  if (!href) return null
  return (
    <SmartLink href={href} newTab={newTab} className={cn(buttonClass(variant, size), className)}>
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />}
    </SmartLink>
  )
}
